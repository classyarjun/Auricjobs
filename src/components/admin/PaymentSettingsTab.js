'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { LoaderCircle, Save, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import apiClient from '../../lib/api';

const formatAmount = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
}).format(amount);

export default function PaymentSettingsTab({ feeQuery }) {
  const queryClient = useQueryClient();
  const fee = feeQuery.data;
  const [amount, setAmount] = useState('');
  const [editing, setEditing] = useState(false);

  const saveMutation = useMutation({
    mutationFn: () => apiClient.put('/admin/payments/fee', { amount: Number(amount) }),
    onSuccess: ({ data }) => {
      queryClient.setQueryData(['adminApplicationFee'], data);
      queryClient.invalidateQueries({ queryKey: ['publicApplicationFee'] });
      setAmount('');
      setEditing(false);
      toast.success('Application fee updated.');
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Could not update application fee.'),
  });

  const disableMutation = useMutation({
    mutationFn: () => apiClient.delete('/admin/payments/fee'),
    onSuccess: ({ data }) => {
      queryClient.setQueryData(['adminApplicationFee'], data);
      queryClient.invalidateQueries({ queryKey: ['publicApplicationFee'] });
      setEditing(false);
      toast.success('Application fee deactivated. Existing payment records are unchanged.');
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Could not deactivate application fee.'),
  });

  if (feeQuery.isPending) {
    return (
      <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#e1e8e2] bg-white py-16 text-sm text-[#65756d]">
        <LoaderCircle className="h-5 w-5 animate-spin" /> Loading payment settings…
      </div>
    );
  }

  if (feeQuery.isError || !fee) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-white p-6 text-sm text-[#8f3d37]">
        Could not load payment settings. Refresh and try again.
      </div>
    );
  }

  const isPending = saveMutation.isPending || disableMutation.isPending;

  return (
    <section className="max-w-3xl rounded-2xl border border-[#e1e8e2] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52715f]">Payment plan</p>
          <h2 className="mt-1 text-xl font-semibold text-[#18362c]">Application fee</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#65756d]">
            Set the fee applicants will be charged for new applications. Existing applications keep their saved amount.
          </p>
        </div>
        <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
          fee.enabled ? 'bg-[#ecfdf5] text-[#066f4b]' : 'bg-[#f1f5f9] text-[#475569]'
        }`}>
          {fee.enabled ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="mt-7 rounded-xl bg-[#f4f7f4] p-5">
        <p className="text-sm font-medium text-[#65756d]">Current fee</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-[#18362c]">{formatAmount(fee.amount)}</p>
        {!fee.enabled && (
          <p className="mt-2 text-sm text-[#8f3d37]">New applications are paused until you set and save a fee.</p>
        )}
      </div>

      {editing ? (
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            saveMutation.mutate();
          }}
        >
          <label className="block text-sm font-medium text-[#34483c]">
            New application fee (INR)
            <input
              autoFocus
              type="number"
              name="amount"
              min="0.01"
              max="100000"
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="mt-2 w-full max-w-sm rounded-lg border border-[#d6dfd8] px-3 py-2.5 outline-none focus:border-[#52715f]"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-60"
            >
              {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save fee
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setAmount('');
              }}
              disabled={isPending}
              className="min-h-10 rounded-lg border border-[#d6dfd8] px-4 py-2 text-sm font-semibold text-[#34483c] hover:bg-[#f4f7f4]"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setAmount(String(fee.amount));
              setEditing(true);
            }}
            className="min-h-10 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2 text-sm font-semibold text-white hover:brightness-95"
          >
            Edit fee
          </button>
          {fee.enabled ? (
            <button
              type="button"
              disabled={isPending}
              onClick={() => {
                if (window.confirm('Deactivate the application fee? New applications will be paused. Existing payments and receipts will remain unchanged.')) {
                  disableMutation.mutate();
                }
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-rose-200 px-4 py-2 text-sm font-semibold text-[#8f3d37] hover:bg-rose-50 disabled:opacity-60"
            >
              {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete / deactivate
            </button>
          ) : null}
        </div>
      )}
      <p className="mt-5 text-xs leading-5 text-[#718078]">
        Fee must be between INR 0.01 and INR 100,000, with up to two decimal places. Deleting deactivates the fee; it does not erase existing payment history.
      </p>
    </section>
  );
}
