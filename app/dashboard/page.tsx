import PostCard from "@/components/PostCard";
import { PostResponse } from "@/lib/post";
import Link from "next/link";

export default async function Dashboard() {
  const BASE_API = process.env.NEXT_PUBLIC_API_URL;

  if (!BASE_API) {
    throw new Error("NEXT_PUBLIC_API_URL is not defined");
  }

  const res = await fetch(`${BASE_API}posts`);
  const posts: PostResponse[] = await res.json();

  return (
    <div className = "grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

      {posts.map((post) => (
  <Link href={`/dashboard/${post.id}`} key={post.id}>
    <PostCard
      userId={post.userId}
      id={post.id}
      title={post.title}
      body={post.body}
    />
  </Link>
))}
    </div>
  );
}