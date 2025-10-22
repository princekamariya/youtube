import React from "react";

const commentsData = [
    {
        name: "Prins Kamariya",
        text: "This feature looks great! Really impressed with the UI design.",
        replies: [],
    },
    {
        name: "Aarav Mehta",
        text: "I think the performance can be improved slightly. What do you think?",
        replies: [
            {
                name: "Neha Patel",
                text: "Yeah, optimizing the API response time could help.",
                replies: [],
            },
            {
                name: "Rohan Sharma",
                text: "Totally agree! Caching would make a big difference here.",
                replies: [
                    {
                        name: "Ishita Desai",
                        text: "We could use Redis for caching — it’s super efficient.",
                        replies: [
                            {
                                name: "Vivek Joshi",
                                text: "Redis sounds like a solid idea. Let’s test it out.",
                                replies: [
                                    {
                                        name: "Ananya Gupta",
                                        text: "I’ll set up a small demo for Redis caching tomorrow.",
                                        replies: [
                                            {
                                                name: "Devansh Rana",
                                                text: "Awesome! Looking forward to seeing the results.",
                                                replies: [],
                                            },
                                        ],
                                    },
                                    {
                                        name: "Krisha Patel",
                                        text: "Maybe we can also try database indexing along with caching.",
                                        replies: [],
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "Harshil Trivedi",
        text: "Loved the new dashboard design — clean and simple!",
        replies: [],
    },
    {
        name: "Riya Shah",
        text: "Can someone explain how the authentication flow works here?",
        replies: [],
    },
    {
        name: "Dhruv Malhotra",
        text: "I’ve tested this on mobile, and it works perfectly.",
        replies: [],
    },
    {
        name: "Sneha Bhatt",
        text: "Great work everyone! Let’s continue refining the details.",
        replies: [],
    },
];

const Comment = ({ data }) => {
    const { name, text } = data;
    return (
        <div className="flex shadow-sm bg-gray-100 p-2 rounded-lg my-2">
            <img
                className="w-12 h-12"
                src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
                alt="user"
            />
            <div className="px-3">
                <p className="font-bold">{name}</p>
                <p>{text}</p>
            </div>
        </div>
    );
};

const CommentsList = ({ comments }) => {
    return comments.map((comment, index) => (
        <div key={index}>
            <Comment data={comment} />
            <div className="pl-5 border border-l-black ml-5">
                <CommentsList comments={comment.replies} />
            </div>
        </div>
    ));
};

function CommentsContainer() {
    return (
        <div className="m-5 p-2">
            <h1 className="text-2xl font-bold">Comments:</h1>
            <CommentsList comments={commentsData} />
        </div>
    );
}

export default CommentsContainer;
