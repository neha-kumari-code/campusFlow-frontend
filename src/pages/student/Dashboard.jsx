import Sidebar from "../../components/student/Sidebar";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.js";

import {
  Plus,
  ClipboardList,
  Clock3,
  LoaderCircle,
  CheckCircle2,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Bell,
  UserCheck,
  FilePlus2,
  UserX,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Issues",
    value: 12,
    icon: ClipboardList,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    title: "Pending",
    value: 3,
    icon: Clock3,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    title: "In Progress",
    value: 4,
    icon: LoaderCircle,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Resolved",
    value: 5,
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

const recentIssues = [
  {
    id: "#CF1024",
    title: "Water leakage in washroom",
    category: "Plumbing",
    location: "Hostel Block A",
    date: "28 Dec 2026",
    status: "In Progress",
  },
  {
    id: "#CF1023",
    title: "Broken street light",
    category: "Electrical",
    location: "Campus Road",
    date: "27 Dec 2026",
    status: "Resolved",
  },
  {
    id: "#CF1022",
    title: "Damaged classroom chair",
    category: "Furniture",
    location: "Lecture Hall 2",
    date: "26 Dec 2026",
    status: "Pending",
  },
  {
    id: "#CF1021",
    title: "Unclean washroom",
    category: "Sanitation",
    location: "Academic Block",
    date: "25 Dec 2026",
    status: "Assigned",
  },
];

const activities = [
  {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Issue marked as resolved",
    description: "Broken street light - Campus Road",
    time: "2 hours ago",
  },
  {
    icon: UserCheck,
    color: "text-blue-600",
    bg: "bg-blue-50",
    title: "Worker assigned to your issue",
    description: "Water leakage - Hostel Block A",
    time: "Yesterday",
  },
  {
    icon: FilePlus2,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    title: "New issue reported",
    description: "Damaged classroom chair",
    time: "2 days ago",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Assigned: "bg-purple-50 text-purple-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Resolved: "bg-emerald-50 text-emerald-700",
};

export const Dashboard = () => {
  const { loading, user } = useContext(AuthContext);
  if (loading) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>

          <h2 className="mt-5 text-lg font-semibold text-gray-800">
            Loading your dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while we verify your account...
          </p>
        </div>
      </div>
    );
  }
  if (!user) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <UserX size={30} className="text-red-500" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            Authentication Required
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            We couldn't find your account. Please log in to access your student
            dashboard.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Go to Login
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">STUDENT PORTAL</p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Here's what's happening with your campus issues.
          </p>
        </div>

        <Link
          to="/student/report-issue"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={19} />
          Report New Issue
        </Link>
      </section>

      {/* Statistics Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-800">Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            Summary of your reported issues.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon size={22} className={stat.color} />
                  </div>

                  <ArrowUpRight size={18} className="text-gray-300" />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-gray-900">
                  {stat.value}
                </h3>

                <p className="mt-1 text-sm text-gray-500">{stat.title}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Issues */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Recent Issues</h2>
            <p className="mt-1 text-sm text-gray-500">
              Track the status of your latest complaints.
            </p>
          </div>

          <Link
            to="/student/my-issues"
            className="flex w-fit items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View All <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Issue</th>
                <th className="px-5 py-4 font-semibold">Location</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentIssues.map((issue) => (
                <tr key={issue.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {issue.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {issue.id} · {issue.category}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin size={15} />
                      {issue.location}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 whitespace-nowrap text-sm text-gray-500">
                      <CalendarDays size={15} />
                      {issue.date}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[issue.status]}`}
                    >
                      {issue.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Activity and Notifications */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Recent Activity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest updates on your issues.
          </p>

          <div className="mt-6 space-y-6">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.bg}`}
                  >
                    <Icon size={19} className={activity.color} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {activity.description}
                    </p>
                    <p className="mt-2 text-xs text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Notifications</h2>
              <p className="mt-1 text-sm text-gray-500">
                Important updates for you.
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-3">
              <Bell size={21} className="text-indigo-600" />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-gray-100 p-4">
              <p className="text-sm font-semibold text-gray-800">
                Your issue is now in progress
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Water leakage - Hostel Block A
              </p>
              <p className="mt-2 text-xs text-gray-400">2 hours ago</p>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <p className="text-sm font-semibold text-gray-800">
                Worker assigned to your issue
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Broken street light - Campus Road
              </p>
              <p className="mt-2 text-xs text-gray-400">Yesterday</p>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <p className="text-sm font-semibold text-gray-800">
                Your issue has been resolved
              </p>
              <p className="mt-1 text-xs text-gray-500">Classroom fan repair</p>
              <p className="mt-2 text-xs text-gray-400">2 days ago</p>
            </div>
          </div>

          <Link
            to="/student/notifications"
            className="mt-5 block text-center text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View All Notifications
          </Link>
        </div>
      </section>
    </div>
  );
};
