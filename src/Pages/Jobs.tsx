
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Search,
  BriefcaseBusiness,
  RefreshCw,
  Plus,
  X,
} from "lucide-react";
import { getJobs, createJob } from "../services/jobsApi";

const jobTypes: Record<number, string> = {
  0: "Email",
  1: "Report",
  2: "Webhook",
  3: "Cleanup",
};

const jobStatuses: Record<number, string> = {
  0: "Pending",
  1: "Running",
  2: "Completed",
  3: "Failed",
  4: "Cancelled",
};

export default function Jobs() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("Report");
  const [priority, setPriority] = useState(3);
  const [payload, setPayload] = useState(
    '{"reportName":"Daily Sales","content":"Generated from dashboard"}'
  );
  const [formError, setFormError] = useState("");

  const {
    data: jobs = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["jobs"],
    queryFn: getJobs,
  });

  const createMutation = useMutation({
    mutationFn: createJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      setIsModalOpen(false);
      setName("");
      setFormError("");
    },
    onError: (error) => {
      setFormError(
        error instanceof Error ? error.message : "Failed to create job"
      );
    },
  });

  const filteredJobs = jobs.filter((job) =>
    job.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleCreateJob() {
    setFormError("");

    if (name.trim().length < 3) {
        setFormError("Job name must contain at least 3 characters.");
        return;
    }
    let parsedPayload: Record<string, unknown>;

    try {
      parsedPayload = JSON.parse(payload);

      if (
        parsedPayload === null ||
        Array.isArray(parsedPayload) ||
        typeof parsedPayload !== "object"
      ) {
        setFormError("Payload must be a JSON object.");
        return;
      }
    } catch {
      setFormError("Please enter valid JSON.");
      return;
    }

    createMutation.mutate({
      name: name.trim(),
      type,
      payload: parsedPayload,
      priority,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Jobs</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Manage and monitor your scheduled jobs.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
          >
            <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={() => {
              setFormError("");
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-500"
          >
            <Plus size={16} />
            Create Job
          </button>
        </div>
      </div>

      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search jobs..."
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-purple-500"
        />
      </div>

      {isLoading && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-zinc-400">
          Loading jobs...
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-900 bg-red-950/30 p-6">
          <p className="font-medium text-red-400">Could not load jobs</p>
          <p className="mt-2 text-sm text-zinc-400">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
          <button
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-red-900 px-4 py-2 text-sm text-white"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="border-b border-zinc-800 px-5 py-4">
            <h2 className="font-semibold text-white">
              All Jobs ({filteredJobs.length})
            </h2>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="p-10 text-center">
              <BriefcaseBusiness className="mx-auto mb-3 text-zinc-500" size={28} />
              <p className="text-zinc-300">No jobs found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-950 text-zinc-400">
                  <tr>
                    <th className="px-5 py-3">Job</th>
                    <th className="px-5 py-3">Type</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Priority</th>
                    <th className="px-5 py-3">Created</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-800">
                  {filteredJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-zinc-800/50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-white">{job.name}</p>
                        <p className="text-xs text-zinc-500">ID: {job.id}</p>
                      </td>
                      <td className="px-5 py-4 text-zinc-300">
                        {jobTypes[job.type] ?? "Unknown"}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-200">
                          {jobStatuses[job.status] ?? "Unknown"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-zinc-300">{job.priority}</td>
                      <td className="px-5 py-4 text-zinc-400">
                        {new Date(job.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-xl border border-zinc-700 bg-zinc-900 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Create Job</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Job Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Daily Sales Report"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Job Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-white"
                >
                  <option value="Email">Email</option>
                  <option value="Report">Report</option>
                  <option value="Webhook">Webhook</option>
                  <option value="Cleanup">Cleanup</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Priority (1–5)
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-sm text-white"
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  JSON Payload
                </label>
                <textarea
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                  rows={5}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 font-mono text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              {formError && (
                <p className="text-sm text-red-400">{formError}</p>
              )}

              <button
                onClick={handleCreateJob}
                disabled={createMutation.isPending}
                className="w-full rounded-lg bg-purple-600 py-3 text-sm font-medium text-white hover:bg-purple-500 disabled:opacity-50"
              >
                {createMutation.isPending ? "Creating..." : "Create Job"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
