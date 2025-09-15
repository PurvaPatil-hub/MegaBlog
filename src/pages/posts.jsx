<div className="w-full flex justify-center mb-6 relative">
  <div className="max-w-3xl w-full bg-white shadow-lg rounded-xl overflow-hidden">
    <img
      src={appwriteService.getFilePreview(post.featuredImage)}
      alt={post.title}
      className="w-full h-80 object-cover rounded-t-xl"
    />

    {isAuthor && (
      <div className="absolute right-6 top-6 flex space-x-3">
        <Link to={`/edit-post/${post.$id}`}>
          <Button bgColor="bg-green-500">Edit</Button>
        </Link>
        <Button bgColor="bg-red-500" onClick={deletePost}>
          Delete
        </Button>
      </div>
    )}

    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
      <div className="prose max-w-none text-gray-700 leading-relaxed">
        {parse(post.content)}
      </div>
    </div>
  </div>
</div>
