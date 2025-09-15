import React, { useState, useEffect } from "react";
import { Container, PostCard } from "../components";
import appwriteService from "../appwrite/config";
import { motion } from "framer-motion";

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  return (
    <div className="w-full py-12 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      <Container>
        <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
          ✨ All Posts
        </h1>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.$id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* PostCard directly, no wrapper */}
              <PostCard {...post} />
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
