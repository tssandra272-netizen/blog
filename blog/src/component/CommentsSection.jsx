import { useEffect, useState } from "react";
import { MessageCircle, User, Send } from "lucide-react";

export default function CommentsSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    if (!postId) {
      setLoading(false);
      return;
    }

    async function fetchComments() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch comments");
        }

        const data = await response.json();
        setComments(data);
      } catch (err) {
        setError("Comments could not be loaded.");
      } finally {
        setLoading(false);
      }
    }

    fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !newComment.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/comments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            postId: Number(postId),
            name,
            email,
            body: newComment,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to post comment");
      }

      const data = await response.json();

      // Add new comment to the screen immediately
      setComments((previousComments) => [
        ...previousComments,
        { ...data, id: Date.now() },
      ]);

      setName("");
      setEmail("");
      setNewComment("");
    } catch (err) {
      alert("Comment submit cheyyan kazhinjilla. Please try again.");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">

      {/* Heading */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-[#E5F3ED] text-[#168C83] rounded-xl flex items-center justify-center">
          <MessageCircle size={24} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#172B3A]">
            Join the Conversation
          </h2>
          <p className="text-sm text-gray-500">
            {comments.length} comments
          </p>
        </div>
      </div>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmit} className="mb-12">

        <h3 className="text-xl font-bold text-[#172B3A] mb-5">
          Leave a Comment
        </h3>

        <div className="grid md:grid-cols-2 gap-4 mb-4">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#168C83]"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#168C83]"
          />

        </div>

        <textarea
          rows="5"
          placeholder="Write your comment here..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#168C83] resize-none mb-4"
        />

        <button
          type="submit"
          className="flex items-center gap-2 bg-[#168C83] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#116E67] transition"
        >
          <Send size={18} />
          Post Comment
        </button>

      </form>

      {/* Existing Comments */}
      <div>
        <h3 className="text-xl font-bold text-[#172B3A] mb-6">
          All Comments
        </h3>

        {loading && (
          <p className="text-center py-8 text-[#168C83]">
            Loading comments...
          </p>
        )}

        {error && (
          <p className="text-center py-8 text-red-500">{error}</p>
        )}

        {!loading && !error && comments.length === 0 && (
          <p className="text-center py-8 text-gray-500">
            No comments yet. Be the first to comment!
          </p>
        )}

        {!loading && !error && comments.length > 0 && (
          <div className="space-y-6">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="flex gap-4 border-b border-gray-100 pb-6 last:border-0"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#E5F3ED] text-[#168C83] flex items-center justify-center">
                  <User size={21} />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#172B3A]">
                    {comment.name}
                  </h4>

                  <p className="text-sm text-[#168C83] mt-1 break-all">
                    {comment.email}
                  </p>

                  <p className="text-gray-600 leading-7 mt-3">
                    {comment.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}