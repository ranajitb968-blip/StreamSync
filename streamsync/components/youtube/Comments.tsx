
// "use client";
// import { id } from "date-fns/locale";
// import React,{useEffect, useState} from "react";
// import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
// import { Button } from "../ui/button";
// import { formatDistanceToNow } from "date-fns";
// interface Comment {
//     _id: string;
//     videoId: string;
//     userid: string;
//     commentbody: string;
//     usercommented: string;
//     commentedon: string;
// }

// const Comments = ({videoId}:any) => {
//     const [Comments, setComments] = useState<Comment[]>([]);
//     const [newComment, setNewComment] = useState("");
//     const[isSubmitting, setIsSubmitting] = useState(false);
//     const[editingCommentId, setEditingCommentId] = useState<string | null>(null);
//     const [editText, setEditText] = useState("");

//     const user: any ={
//         id:"1",
//         name:"John Doe",
//         email:"john.doe@example.com",
//         image:"https://i.pravatar.cc/150?img=3",
//     };

//     const fetchedComments = [
//         {
//             _id: "1",
//             videoid: videoId,
//             userid: "1",
//             commentbody: "Great video! Really enjoyed it.",
//             usercommented: "John Doe",
//             commentedon: new Date(Date.now() - 3600000).toISOString(),
//         },
//         {
//             _id: "2",
//             videoid: videoId,
//             userid: "2",
//             commentbody: "I found this video very informative.",
//             usercommented: "Jane Smith",
//             commentedon: new Date(Date.now() - 7200000).toISOString(),
//         },
//     ];
//     useEffect(() => {
//         loadComments();
//     }, [videoId]);

//     const loadComments = async () => {
//         setComments(fetchedComments);
//     };
//     const handleSubmitComment = async () => {
//         if (!user || !newComment.trim()) return;

//     setIsSubmitting(true);
//     try {
//         const newcommentObj: Comment = {
//             _id: Date.now().toString(),
//             videoId:videoId,
//             userid: user.id,
//             commentbody: newComment,
//             usercommented: user.name || "Anonymous",
//             commentedon: new Date().toISOString(),
//         };
//       setComments([newcommentObj, ...Comments]);
//       setNewComment("");
//     } catch (error) {
//         console.error("Error submitting comment:", error);
//     } finally {
//         setIsSubmitting(false);
//     }
//     };
//     const handleEdit = (comments: Comment) => {
//         setEditingCommentId(comments._id);
//         setEditText(comments.commentbody);
//     };

//     const handleUpdateComment =() => {
//         if(!editText.trim()) return;

//         setComments((prev) => 
//             prev.map((c) =>
//                 c._id === editingCommentId ? { ...c, commentbody: editText } : c
//             )
//         );
//         setEditingCommentId(null);
//         setEditText("");
    
//     };

//     const handleDelete =(id: string) => {
//         setComments((prev) => prev.filter((c) => c._id !== id));
//     };
//     return ( <div>
//         <h2>{Comments.length} Comments</h2>
//         {user && (
//             <div className="flex items-start gap-4 mt-4">
//                 <Avatar  className="w-10 h-10">
//                   <AvatarImage src={user.image} alt={user.name} />
//                   <AvatarFallback>{user.name[0]}</AvatarFallback>
//                 </Avatar>
//                 <div className="flex-1 space-y-2">
//                     {/* <textarea
//                     value={newComment}
//                     onChange={(e: any) => setNewComment(e.target.value)}
//                    className="min-h-[80px] resize-none border-0 border-b-2 rounded-none focus-visible:ring-0"
//                     placeholder="Write a comment..."
//                     /> */}

//                     <textarea
//                       value={newComment}
//                       onChange={(e: any) => setNewComment(e.target.value)}
//                       className="w-full resize-none border-0 border-b outline-none focus-visible:ring-0 h-6"
//                       placeholder="Add a comment..."
//                       />
                
//                     <div className="flex gap-2 justify-end">
//                         <Button 
//                         variant="ghost"
//                         onClick={() => setNewComment("")} disabled={!newComment.trim()}>Cancel</Button>
//                         <Button
//                          onClick={handleSubmitComment}
//                             disabled={!newComment.trim() || isSubmitting}
//                          >Comment
//                          </Button>
//                 </div>
//             </div>
//             </div>
//         )}
//         <div>
//             {Comments.map((comment) => (
//                 <div key={comment._id}  >
//                     <Avatar>
//                         <AvatarFallback>{
//                             comment.usercommented[0]
//                         }</AvatarFallback>
//                     </Avatar>
//                     <div>
//                         <div>
//                             <span>{comment.usercommented}</span>
//                             <span>
//                                 {formatDistanceToNow(new Date(comment.commentedon))} ago
//                             </span>
//                         </div>
//                         {editingCommentId === comment._id ? (
                          
//                              <div className="flex flex-col gap-2 mt-2">
//                                  <textarea
//                                 value={editText}
//                                 onChange={(e) => setEditText(e.target.value)}
//                                 className="w-full border rounded-md p-2"
//                                 /> 
                             
//                               <div  className="flex gap-2" >
//                                     <Button onClick={handleUpdateComment}>Save</Button>
                              
                        
//                         <Button 
//                         onClick={ () =>{
//                             setEditingCommentId(null);
//                             setEditText("");
                        
//                         }}
//                         >
//                             Cancel
//                         </Button>
//                     </div>
//                 </div>
//             ) : (
//                 <>
//                 <p>{comment.commentbody}</p>
//                 {comment.userid === user?.id && (
//                     <div className="flex gap-2 mt-2">
//                         <Button onClick={() => handleEdit(comment)}>Edit</Button>
//                         <Button onClick={() => handleDelete(comment._id)}>Delete</Button>
//                     </div>
//                 )}
//                 </>
//             )}
//         </div>
//     </div>
//     ))}
//     </div>
//     </div>
//     );
//     };
// export default Comments;



"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { formatDistanceToNow } from "date-fns";

interface Comment {
  _id: string;
  username: string;
  city: string;
  text: string;
  likes: number;
  dislikes: number;
}

const Comments = ({ videoId }: any) => {
    // const [Comments, setComments] = useState([]);

    const [currentCity, setCurrentCity] = useState("Loading...");
  const [Comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const user: any = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    image: "https://i.pravatar.cc/150?img=3",
  };

  useEffect(() => {
    loadComments();
  }, [videoId]);

useEffect(() => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );

      const data = await res.json();

      setCurrentCity(
        data.address.city ||
        data.address.town ||
        data.address.village ||
        "Unknown"
      );
    },
    () => {
      setCurrentCity("Permission Denied");
    }
  );
}, []);






  const loadComments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/comment/all");
      setComments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmitComment = async () => {
    if (!user || !newComment.trim()) return;

    setIsSubmitting(true);

    try {
      await axios.post("http://localhost:5000/comment/add", {
        username: user.name,
        text: newComment,
      });

      setNewComment("");
      loadComments();
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (comment: any) => {
    setEditingCommentId(comment._id);
    setEditText(comment.text);
  };

  const handleUpdateComment = async () => {
    if (!editText.trim()) return;

    try {
      await axios.patch(
        `http://localhost:5000/comment/update/${editingCommentId}`,
        {
          text: editText,
        }
      );

      setEditingCommentId(null);
      setEditText("");
      loadComments();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:5000/comment/delete/${id}`);
      loadComments();
    } catch (error) {
      console.log(error);
    }
  };

  const likeComment = async (id: string) => {
    await axios.patch(`http://localhost:5000/comment/like/${id}`);
    loadComments();
  };

  const dislikeComment = async (id: string) => {
    await axios.patch(`http://localhost:5000/comment/dislike/${id}`);
    loadComments();
  };

  return (
    <div>
      <h2>{Comments.length} Comments</h2>

      {user && (
        <div className="flex items-start gap-4 mt-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user.image} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <textarea
              value={newComment}
              onChange={(e: any) => setNewComment(e.target.value)}
              className="w-full resize-none border-0 border-b outline-none h-6"
              placeholder="Add a comment..."
            />

            <div className="flex gap-2 justify-end">
              <Button
                variant="ghost"
                onClick={() => setNewComment("")}
                disabled={!newComment.trim()}
              >
                Cancel
              </Button>

              <Button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting}
              >
                Comment
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-6">
        {Comments.map((comment) => (
          <div key={comment._id} className="flex gap-3">
            <Avatar>
              <AvatarFallback>{comment.username[0]}</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex gap-2 text-sm">
                <span className="font-semibold">{comment.username}</span>
                {/* <span>{currentCity}</span> */}
                <span className="text-sm text-gray-500">
                { currentCity}
                </span>
              </div>

              {editingCommentId === comment._id ? (
                <div className="mt-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full border rounded p-2"
                  />

                  <div className="flex gap-2 mt-2">
                    <Button onClick={handleUpdateComment}>Save</Button>

                    <Button
                      onClick={() => {
                        setEditingCommentId(null);
                        setEditText("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="mt-1">{comment.text}</p>

                  <div className="flex gap-2 mt-3">
                    <Button onClick={() => likeComment(comment._id)}>
                      👍 {comment.likes}
                    </Button>

                    <Button onClick={() => dislikeComment(comment._id)}>
                      👎 {comment.dislikes}
                    </Button>

                    {comment.username === user.name && (
                      <>
                        <Button onClick={() => handleEdit(comment)}>
                          Edit
                        </Button>

                        <Button
                          onClick={() => handleDelete(comment._id)}
                        >
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;

