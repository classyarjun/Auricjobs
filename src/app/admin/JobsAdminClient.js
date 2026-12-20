'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { LoaderCircle, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import JobManagementTab from '../../components/admin/JobManagementTab';
import ApplicationsTab from '../../components/admin/ApplicationsTab';
import PaymentSettingsTab from '../../components/admin/PaymentSettingsTab';
import AnalyticsTab from '../../components/admin/AnalyticsTab';
import { useAuth } from '../../lib/authContext';
import apiClient from '../../lib/api';

const EMPTY_JOB = {
  title: '',
  department: '',
  location: '',
  employmentType: 'Full-time',
  description: '',
  requirementsText: '',
  salaryRange: '',
  applicationDeadline: '',
  active: true,
};

const toFormValues = (job) => ({
  ...job,
  requirementsText: (job.requirements || []).join('\n'),
  applicationDeadline: job.applicationDeadline ? job.applicationDeadline.slice(0, 10) : '',
});

export default function JobsAdminClient() {
  const { user, loading } = useAuth();
  const queryClient = useQueryClient();
  const [activeSection, setActiveSection] = useState('jobs');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_JOB);
  const [editingId, setEditingId] = useState('');
  const [notice, setNotice] = useState('');
  const [deletingJobId, setDeletingJobId] = useState('');
  const [deletingApplicationId, setDeletingApplicationId] = useState('');
  const [togglingJobId, setTogglingJobId] = useState('');
  const [applicationFrom, setApplicationFrom] = useState('');
  const [applicationTo, setApplicationTo] = useState('');
  const [applicationsPage, setApplicationsPage] = useState(1);
  const [applicationsNotice, setApplicationsNotice] = useState('');
  const [exportingApplications, setExportingApplications] = useState(false);

  const hasApplicationDateRange = Boolean(applicationFrom || applicationTo);
  const applicationDateRangeReady = !hasApplicationDateRange ||
    (Boolean(applicationFrom && applicationTo) && applicationFrom <= applicationTo);

  const jobsQuery = useQuery({
    queryKey: ['adminJobs'],
    queryFn: async () => (await apiClient.get('/admin/jobs')).data.jobs,
    enabled: Boolean(user?.isAdmin),
  });

  const applicationsQuery = useQuery({
    queryKey: ['adminApplications', applicationFrom, applicationTo, applicationsPage],
    queryFn: async () => (await apiClient.get('/admin/applications', {
      params: {
        ...(applicationFrom && applicationTo ? { from: applicationFrom, to: applicationTo } : {}),
        page: applicationsPage,
      },
    })).data,
    enabled: Boolean(user?.isAdmin && applicationDateRangeReady),
  });

  const applicationFeeQuery = useQuery({
    queryKey: ['adminApplicationFee'],
    queryFn: async () => (await apiClient.get('/admin/payments/fee')).data,
    enabled: Boolean(user?.isAdmin),
  });

  const analyticsQuery = useQuery({
    queryKey: ['adminAnalytics'],
    queryFn: async () => (await apiClient.get('/admin/analytics')).data,
    enabled: Boolean(user?.isAdmin),
  });

  const saveMutation = useMutation({
    mutationFn: async (job) => {
      const payload = {
        title: job.title,
        department: job.department,
        location: job.location,
        employmentType: job.employmentType,
        description: job.description,
        requirements: job.requirementsText.split(/\r?\n/).map((item) => item.trim()).filter(Boolean),
        salaryRange: job.salaryRange,
        applicationDeadline: job.applicationDeadline || null,
        active: job.active,
      };
      return editingId
        ? apiClient.put(`/admin/jobs/${editingId}`, payload)
        : apiClient.post('/admin/jobs', payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminJobs'] });
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      const message = editingId ? 'Job listing updated.' : 'New job listing created.';
      setForm(EMPTY_JOB);
      setEditingId('');
      setIsJobModalOpen(false);
      setNotice(message);
      toast.success(message);
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Could not save this job.';
      setNotice(message);
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => {
      setDeletingJobId(id);
      return apiClient.delete(`/admin/jobs/${id}`);
    },
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ['adminJobs'] });
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      if (editingId === id) {
        setEditingId('');
        setForm(EMPTY_JOB);
        setIsJobModalOpen(false);
      }
      setNotice('Job listing deleted.');
      toast.success('Job listing deleted.');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Could not delete this job.';
      setNotice(message);
      toast.error(message);
    },
    onSettled: () => setDeletingJobId(''),
  });

  const deleteApplicationMutation = useMutation({
    mutationFn: (id) => {
      setDeletingApplicationId(id);
      return apiClient.delete(`/admin/applications/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminApplications'] });
      setApplicationsNotice('Application deleted.');
      toast.success('Application deleted.');
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Could not delete this application.';
      setApplicationsNotice(message);
      toast.error(message);
    },
    onSettled: () => setDeletingApplicationId(''),
  });

  const togglePublishMutation = useMutation({
    mutationFn: ({ id, active }) => {
      setTogglingJobId(id);
      return apiClient.put(`/admin/jobs/${id}`, { active });
    },
    onSuccess: (_data, { active }) => {
      queryClient.invalidateQueries({ queryKey: ['adminJobs'] });
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      const message = active ? 'Job listing published.' : 'Job listing unpublished.';
      setNotice(message);
      toast.success(message);
    },
    onError: (error) => {
      const message = error.response?.data?.message || 'Could not update job visibility.';
      setNotice(message);
      toast.error(message);
    },
    onSettled: () => setTogglingJobId(''),
  });

  const changeField = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setNotice('');
    saveMutation.mutate(form);
  };

  const exportApplications = async () => {
    setExportingApplications(true);
    setApplicationsNotice('');
    try {
      const { data } = await apiClient.get('/admin/applications/export.csv', {
        params: { from: applicationFrom, to: applicationTo },
        responseType: 'blob',
      });
      const downloadUrl = URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `auric-applications-${applicationFrom}-to-${applicationTo}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      const message = 'CSV export downloaded. Sensitive identifiers are masked.';
      setApplicationsNotice(message);
      toast.success('CSV export downloaded.');
    } catch {
      const message = 'Could not export applications. Check the date range and try again.';
      setApplicationsNotice(message);
      toast.error(message);
    } finally {
      setExportingApplications(false);
    }
  };

  const refreshAll = () => {
    jobsQuery.refetch();
    if (applicationDateRangeReady) {
      applicationsQuery.refetch();
    }
    if (activeSection === 'payments') applicationFeeQuery.refetch();
    if (activeSection === 'analytics') analyticsQuery.refetch();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f9f7]">
        <Navbar />
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-4">
          <LoaderCircle className="h-7 w-7 animate-spin text-[#234c3b]" />
          <p className="text-sm font-medium text-[#52645a]">Loading administrator workspace…</p>
        </div>
      </div>
    );
  }

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen bg-[#f7f9f7]">
        <Navbar />
        <main className="mx-auto max-w-lg px-4 py-20">
          <section className="rounded-2xl border border-[#e1e8e2] bg-white p-8 text-center shadow-sm sm:p-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4eb] text-[#234c3b]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="mt-4 text-2xl font-semibold text-[#18362c]">Admin access required</h1>
            <p className="mt-2 text-sm leading-6 text-[#65756d]">
              Sign in with an authorized Auric City Jobs administrator account to manage job openings and review applicant records.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/admin/login"
                className="inline-flex min-h-11 items-center rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                Admin sign in
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-lg border border-[#d6dfd8] px-4 py-2.5 text-sm font-semibold text-[#315d43] hover:bg-[#f4f7f4]"
              >
                Back to listings
              </Link>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const jobs = jobsQuery.data || [];
  const applications = applicationsQuery.data?.applications || [];
  const applicationsPagination = applicationsQuery.data?.pagination;
  const publishedJobs = jobs.filter((job) => job.active).length;

  const stats = {
    totalJobs: jobs.length,
    publishedJobs,
    draftJobs: jobs.length - publishedJobs,
    totalApplications: applicationsPagination?.total ?? 0,
    applicationFee: applicationFeeQuery.data?.amount,
    recentApplications: (analyticsQuery.data?.dailyApplications || [])
      .reduce((total, day) => total + day.total, 0),
  };

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />

      <div className="flex min-h-[calc(100vh-65px)]">
        <AdminSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          stats={stats}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-7xl space-y-7">
            <AdminHeader
              activeTab={activeSection}
              stats={stats}
              isRefreshing={jobsQuery.isFetching || applicationsQuery.isFetching || applicationFeeQuery.isFetching || analyticsQuery.isFetching}
              onRefresh={refreshAll}
              onOpenSidebar={() => setMobileSidebarOpen(true)}
              hasDateRange={Boolean(applicationFrom && applicationTo)}
            />

            {activeSection === 'jobs' ? (
              <JobManagementTab
                jobs={jobs}
                jobsQuery={jobsQuery}
                form={form}
                editingId={editingId}
                isModalOpen={isJobModalOpen}
                notice={notice}
                savePending={saveMutation.isPending}
                deletingJobId={deletingJobId}
                togglingJobId={togglingJobId}
                onFieldChange={changeField}
                onSubmitForm={submitForm}
                onStartCreate={() => {
                  setEditingId('');
                  setForm(EMPTY_JOB);
                  setNotice('');
                  setIsJobModalOpen(true);
                }}
                onStartEdit={(job) => {
                  setEditingId(job.id);
                  setForm(toFormValues(job));
                  setNotice('');
                  setIsJobModalOpen(true);
                }}
                onCloseModal={() => {
                  setIsJobModalOpen(false);
                  setEditingId('');
                  setForm(EMPTY_JOB);
                  setNotice('');
                }}
                onDelete={(id) => deleteMutation.mutate(id)}
                onTogglePublish={(id, active) => togglePublishMutation.mutate({ id, active })}
              />
            ) : activeSection === 'users' ? (
              <ApplicationsTab
                applications={applications}
                pagination={applicationsPagination}
                applicationsQuery={applicationsQuery}
                applicationFrom={applicationFrom}
                applicationTo={applicationTo}
                applicationDateRangeReady={applicationDateRangeReady}
                applicationsPage={applicationsPage}
                applicationsNotice={applicationsNotice}
                exportingApplications={exportingApplications}
                deletingApplicationId={deletingApplicationId}
                onFromChange={(value) => {
                  setApplicationFrom(value);
                  setApplicationsPage(1);
                  setApplicationsNotice('');
                }}
                onToChange={(value) => {
                  setApplicationTo(value);
                  setApplicationsPage(1);
                  setApplicationsNotice('');
                }}
                onApplyPreset={(from, to) => {
                  setApplicationFrom(from);
                  setApplicationTo(to);
                  setApplicationsPage(1);
                  setApplicationsNotice('');
                }}
                onPageChange={(page) => setApplicationsPage(page)}
                onExportCsv={exportApplications}
                onDelete={(id) => deleteApplicationMutation.mutate(id)}
              />
            ) : activeSection === 'analytics' ? (
              <AnalyticsTab analyticsQuery={analyticsQuery} />
            ) : (
              <PaymentSettingsTab feeQuery={applicationFeeQuery} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
