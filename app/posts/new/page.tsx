import createPost from "@/lib/action";
import Form from "next/form";

export default function NewPost() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>

      <Form action={createPost}>
        <div>
          <label className="space-y-6" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter your post title"
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="content">Content</label>
          <textarea
            name="content"
            id="content"
            rows={6}
            className="w-fullpx-4 py-2 border rounded-lg"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue text-white py-3 rounded-lg hover:bg-blue-600"
        >
          Create Post
        </button>
      </Form>
    </div>
  );
}
