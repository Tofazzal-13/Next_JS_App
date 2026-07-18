import { Geist } from "next/font/google";
import Link from "next/link";

const geist = Geist({
    weight: "400",
    subsets: ["latin"]
})
const BlogsPage = () => {
    const blogs = [
        {
            id: 1,
            title: "Getting Started with JavaScript",
            author: "John Doe",
            category: "JavaScript",
            publishedDate: "2026-07-10",
            readTime: "5 min",
            image: "https://example.com/images/javascript.jpg",
            description:
                "Learn the fundamentals of JavaScript, including variables, functions, loops, and arrays.",
            tags: ["JavaScript", "Programming", "Beginner"]
        },
        {
            id: 2,
            title: "React Hooks Explained",
            author: "Sarah Smith",
            category: "React",
            publishedDate: "2026-07-11",
            readTime: "7 min",
            image: "https://example.com/images/react-hooks.jpg",
            description:
                "Understand how useState, useEffect, and other React Hooks simplify component development.",
            tags: ["React", "Hooks", "Frontend"]
        },
        {
            id: 3,
            title: "Mastering Tailwind CSS",
            author: "Michael Lee",
            category: "CSS",
            publishedDate: "2026-07-12",
            readTime: "6 min",
            image: "https://example.com/images/tailwind.jpg",
            description:
                "Build responsive and modern user interfaces quickly with Tailwind CSS utility classes.",
            tags: ["Tailwind CSS", "CSS", "UI Design"]
        },
        {
            id: 4,
            title: "Understanding REST APIs",
            author: "Emily Brown",
            category: "Backend",
            publishedDate: "2026-07-13",
            readTime: "8 min",
            image: "https://example.com/images/rest-api.jpg",
            description:
                "Learn what REST APIs are, how they work, and how to fetch data using the Fetch API.",
            tags: ["API", "Backend", "Fetch"]
        }
    ];
    return (
        <div className={geist.className}>
            <h3>This is blogs page</h3>
            <div className="flex justify-between ">
                {
                    blogs.map(blog => <div key={blog.id} className="border rounded-xl p-4 text-center">
                        <h3 className="text-3xl font-bold ">{blog.title}</h3>
                        <Link href={`/blogs/${blog.id}`}>Show Details</Link>
                    </div>)
                }
            </div>
        </div>
    );
};

export default BlogsPage;