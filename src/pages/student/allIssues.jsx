import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext.js";
import toast from "react-hot-toast";
import axios from "axios";
import { formatDate } from "../../services/formatDate";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  ArrowLeft,
  ArrowUpRight,
  LoaderCircle,
  AlertCircle,
  FileSearch,
  RefreshCw,
} from "lucide-react";

const statusStyles = {
  reported: "bg-amber-50 text-amber-700 border-amber-200",
  being_reviewed: "bg-yellow-50 text-yellow-700 border-yellow-200",
  assigned: "bg-purple-50 text-purple-700 border-purple-200",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  reopened: "bg-orange-50 text-orange-700 border-orange-200",
  closed: "bg-gray-100 text-gray-700 border-gray-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

export const AllIssues = () => {
  const { loading, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [issues, setIssues] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (loading || !user) return;

    const fetchedIssues = async () => {
      try {
        setFetching(true);
        setError(false);

        const { data } = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/v1/api/issue/unresolved`,
          {
            params: { page },
            withCredentials: true,
          },
        );

        if (data.success) {
          setIssues((prev) =>
            page === 1 ? data.issues : [...prev, ...data.issues],
          );

          setHasMore(data.hasMore);
        }
      } catch (error) {
        console.error(error);
        setError(true);
        toast.error(error?.response?.data?.message || "Unable to fetch issues");
      } finally {
        setFetching(false);
      }
    };

    fetchedIssues();
  }, [page, loading, user]);

  const handleLoadMore = () => {
    if (hasMore && !fetching) {
      setPage((prev) => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-indigo-600" size={36} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <AlertCircle size={36} className="mx-auto text-red-500" />
          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Authentication Required
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Please log in to view campus issues.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Go to Login <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-7">
          <button
            onClick={() => navigate(-1)}
            className="mb-5 cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-lg bg-indigo-100 p-2 text-indigo-600">
                  <FileSearch size={21} />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Campus Flow
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                All Campus Issues
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Browse and track unresolved issues across your visible campus
                locations.
              </p>
            </div>

            <div className="w-fit rounded-xl border border-gray-200 bg-white px-4 py-3">
              <p className="text-xs font-medium text-gray-500">
                Issues displayed
              </p>
              <p className="mt-1 text-xl font-bold text-gray-900">
                {issues.length}
              </p>
            </div>
          </div>
        </div>

        {/* Issue list */}
        {issues.length === 0 && fetching ? (
          <div className="flex min-h-60 items-center justify-center">
            <LoaderCircle className="animate-spin text-indigo-600" size={34} />
          </div>
        ) : error && issues.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <AlertCircle className="mx-auto text-red-500" size={35} />
            <h3 className="mt-4 font-semibold text-gray-800">
              Couldn't load issues
            </h3>
            <button
              onClick={() => {
                setPage(1);
                setIssues([]);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : issues.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
            <FileSearch size={42} className="mx-auto text-gray-300" />
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              No unresolved issues
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Great! There are currently no unresolved issues in your visible
              locations.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {issues.map((issue) => (
                <div
                  key={issue._id}
                  onClick={() => navigate(`/issue/${issue._id}`)}
                  className="group cursor-pointer rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md sm:p-6"
                >
                  {/* Card top */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Issue #{issue._id.slice(-6)}
                      </p>
                      <h2 className="line-clamp-2 text-base font-bold text-gray-900 transition group-hover:text-indigo-600 sm:text-lg">
                        {issue.title}
                      </h2>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:text-xs ${
                        statusStyles[issue.status] ||
                        "border-gray-200 bg-gray-100 text-gray-700"
                      }`}
                    >
                      {issue.status.replaceAll("_", " ")}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                    {issue.description}
                  </p>

                  {/* Details */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin size={15} className="shrink-0 text-indigo-500" />
                      <span>{issue.location?.name || "Unknown location"}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <CalendarDays
                        size={15}
                        className="shrink-0 text-indigo-500"
                      />
                      <span>{formatDate(issue.createdAt)}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-400">
                      View issue details
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600">
                      View Details
                      <ArrowUpRight
                        size={15}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Load more */}
            <div className="mt-8 flex justify-center">
              {hasMore ? (
                <button
                  onClick={handleLoadMore}
                  disabled={fetching}
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-7 py-3 text-sm font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {fetching ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Loading...
                    </>
                  ) : (
                    "Load More Issues"
                  )}
                </button>
              ) : (
                <p className="text-sm text-gray-400">
                  You've reached the end of the issue list.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
