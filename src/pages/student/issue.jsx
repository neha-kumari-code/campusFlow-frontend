import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { formatDate } from "../../services/formatDate.js";
import {
  MapPin,
  CalendarDays,
  Clock3,
  Image as ImageIcon,
  Video,
  AlertCircle,
  ThumbsUp,
  MessageCircle,
  Send,
  UserRound,
  LoaderCircle,
} from "lucide-react";

const statusStyles = {
  reported: "bg-blue-100 text-blue-700",
  being_reviewed: "bg-yellow-100 text-yellow-700",
  assigned: "bg-purple-100 text-purple-700",
  in_progress: "bg-indigo-100 text-indigo-700",
  resolved: "bg-green-100 text-green-700",
  reopened: "bg-orange-100 text-orange-700",
  closed: "bg-gray-100 text-gray-700",
  rejected: "bg-red-100 text-red-700",
};

const formatLabel = (value = "") =>
  value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

export const Issue = () => {
  const { issueId } = useParams();

  const [issue, setIssue] = useState(null);
  const [isCreator, setIsCreator] = useState(false);

  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");

  const [votesCnt, setVotesCnt] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);

  const [loadingIssue, setLoadingIssue] = useState(true);
  const [loadingComments, setLoadingComments] = useState(true);
  const [sendingComment, setSendingComment] = useState(false);
  const [voting, setVoting] = useState(false);

  // Fetch issue details
  useEffect(() => {
    const fetchIssueDetails = async () => {
      try {
        setLoadingIssue(true);

        const { data } = await api.get(`/v1/api/issue/get/${issueId}`);

        if (data.success) {
          setIssue(data.issue);
          setIsCreator(data.isCreatedByYou);
        }
      } catch (error) {
        console.error(error);
        toast.error(
          error?.response?.data?.message || "Unable to fetch issue details",
        );
      } finally {
        setLoadingIssue(false);
      }
    };

    if (issueId) fetchIssueDetails();
  }, [issueId]);

  useEffect(() => {
    // Fetch comments and votes
    const fetchCommentsVotes = async () => {
      try {
        setLoadingComments(true);

        const [commentsRes, votesRes] = await Promise.all([
          api.get(`/v1/api/issue/comments/${issueId}`),
          api.get(`/v1/api/issue/votes/${issueId}`),
        ]);

        if (commentsRes.data.success) {
          setComments(commentsRes.data.comments);
        }

        if (votesRes.data.success) {
          setVotesCnt(votesRes.data.votesCount);
          setHasVoted(votesRes.data.hasVoted);
        }
      } catch (error) {
        console.error("Comments/votes fetching error:", error);

        toast.error(
          error?.response?.data?.message || "Unable to fetch comments or votes",
        );
      } finally {
        setLoadingComments(false);
      }
    };
    if (issueId) fetchCommentsVotes();
  }, [issueId]);

  // Post comment
  const handleCommentSend = async (e) => {
    e.preventDefault();

    const trimmedComment = comment.trim();

    if (!trimmedComment) {
      toast.error("Please write a comment first");
      return;
    }

    try {
      setSendingComment(true);

      const { data } = await api.post(`/v1/api/issue/comment/${issueId}`, {
        comment: trimmedComment,
      });

      if (data.success) {
        setComment("");

        // Refresh comments to display the newly added comment
        const commentsRes = await api.get(`/v1/api/issue/comments/${issueId}`);

        if (commentsRes.data.success) {
          setComments(commentsRes.data.comments);
        }

        toast.success(data.message || "Comment added successfully");
      }
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Unable to post comment");
    } finally {
      setSendingComment(false);
    }
  };

  // Vote / Unvote
  const handleVoteChange = async () => {
    if (voting) return;

    try {
      setVoting(true);

      const endpoint = hasVoted
        ? `/v1/api/issue/unvote/${issueId}`
        : `/v1/api/issue/upvote/${issueId}`;

      const { data } = await api.post(endpoint);

      if (data.success) {
        setVotesCnt((prev) => (hasVoted ? Math.max(0, prev - 1) : prev + 1));

        setHasVoted(!hasVoted);

        toast.success(
          data.message || (hasVoted ? "Vote removed" : "Vote added"),
        );
      }
    } catch (error) {
      console.error(error);

      toast.error(error?.response?.data?.message || "Unable to update vote");
    } finally {
      setVoting(false);
    }
  };

  if (loadingIssue) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <LoaderCircle size={36} className="animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <AlertCircle size={42} className="text-gray-400" />

        <h2 className="mt-4 text-xl font-bold text-gray-800">
          Issue not found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          This issue may have been deleted or you may not have permission to
          view it.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Campus Flow / Issue Details
          </p>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Issue Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View the details and current progress of this reported issue.
          </p>
        </div>

        {/* Main issue card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Issue heading */}
          <div className="border-b border-gray-100 p-5 sm:p-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Issue
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[issue.status] || "bg-gray-100 text-gray-700"
                }`}
              >
                {formatLabel(issue.status)}
              </span>

              {isCreator && (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  ✓ Created by you
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
              {issue.title}
            </h2>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <MapPin size={17} className="text-indigo-500" />
                <span>{issue.location?.name || "Location unavailable"}</span>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={17} className="text-indigo-500" />
                <span>Reported: {formatDate(issue.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border-b border-gray-100 p-5 sm:p-7">
            <h3 className="mb-3 text-lg font-semibold text-gray-900">
              Issue Description
            </h3>

            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-600 sm:text-base">
              {issue.description}
            </p>
          </div>

          {/* Media */}
          {issue.media?.length > 0 && (
            <div className="border-b border-gray-100 p-5 sm:p-7">
              <div className="mb-4 flex items-center gap-2">
                <ImageIcon size={19} className="text-indigo-600" />

                <h3 className="text-lg font-semibold text-gray-900">
                  Attached Media
                </h3>

                <span className="text-sm text-gray-400">
                  ({issue.media.length})
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {issue.media.map((file, index) => (
                  <div
                    key={file.publicId || index}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                  >
                    {file.type === "video" ? (
                      <video
                        src={file.url}
                        controls
                        className="aspect-video w-full object-cover"
                      />
                    ) : (
                      <a href={file.url} target="_blank" rel="noreferrer">
                        <img
                          src={file.url}
                          alt={`Issue attachment ${index + 1}`}
                          className="aspect-video w-full object-cover transition hover:opacity-90"
                        />
                      </a>
                    )}

                    <div className="flex items-center gap-2 px-3 py-2 text-xs text-gray-500">
                      {file.type === "video" ? (
                        <Video size={14} />
                      ) : (
                        <ImageIcon size={14} />
                      )}

                      {formatLabel(file.type)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reopen reason */}
          {issue.reopenReason && (
            <div className="border-b border-gray-100 p-5 sm:p-7">
              <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
                <AlertCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-orange-600"
                />

                <div>
                  <h3 className="font-semibold text-orange-800">
                    Reason for Reopening
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-orange-700">
                    {issue.reopenReason}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Last updated */}
          <div className="flex flex-wrap items-center gap-2 bg-gray-50 px-5 py-4 text-xs text-gray-500 sm:px-7">
            <Clock3 size={15} />
            <span>Last updated: {formatDate(issue.updatedAt)}</span>
          </div>
        </div>

        {/* Community Engagement */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Vote section */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Community Support
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Support this issue to help bring attention to it.
              </p>
            </div>

            <button
              onClick={handleVoteChange}
              disabled={voting}
              aria-pressed={hasVoted}
              className={`inline-flex min-w-32 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
                hasVoted
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                  : "border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {voting ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <ThumbsUp
                  size={18}
                  className={hasVoted ? "fill-current" : ""}
                />
              )}

              {hasVoted ? "Voted" : "Upvote"}

              <span
                className={`ml-1 rounded-md px-2 py-0.5 text-xs ${
                  hasVoted
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {votesCnt}
              </span>
            </button>
          </div>

          {/* Discussion */}
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Discussion</h2>

              <span className="text-sm text-gray-500">
                {comments.length} comments
              </span>
            </div>

            {/* Comments List */}
            {loadingComments ? (
              <div className="flex justify-center py-6">
                <LoaderCircle
                  className="animate-spin text-indigo-600"
                  size={24}
                />
              </div>
            ) : comments.length > 0 ? (
              <div className="space-y-5">
                {comments.map((item) => (
                  <div key={item._id} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100">
                      <span className="font-semibold text-indigo-600">
                        {item.user?.name?.charAt(0).toUpperCase() || "U"}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="rounded-2xl bg-gray-100 px-4 py-3">
                        <p className="text-sm font-semibold text-gray-900">
                          {item.user?.name || "Anonymous"}
                        </p>

                        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
                          {item.content}
                        </p>
                      </div>

                      <p className="ml-3 mt-1.5 text-xs text-gray-400">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-gray-500">
                No comments yet. Start the discussion!
              </p>
            )}

            {/* Send Comment */}
            <form
              onSubmit={handleCommentSend}
              className="mt-6 flex items-center gap-3 rounded-lg border border-gray-300 bg-white px-3 py-2 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
            >
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                disabled={sendingComment}
                className="min-w-0 flex-1 bg-transparent py-1 text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!comment.trim() || sendingComment}
                aria-label="Send comment"
                className="flex h-9 w-10 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {sendingComment ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
