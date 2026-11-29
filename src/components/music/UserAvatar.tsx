import React from "react";

const mockUsers: Record<string, string> = {
  Yanga: "https://cdn.discordapp.com/avatars/234752951887855616/1b4029337c722282e852feff5968875a.png?size=512",
  elikajiwara: "https://cdn.discordapp.com/avatars/447511920862429216/924da9f79595ea9a219a0b8359dc4d5d.webp?size=1024",
  Keitanyan: "https://cdn.discordapp.com/avatars/292273255346339840/4b6e670470b3606107afe463a5f477be.png?size=512",
  Hunniphile: "https://kashima.saya.moe/img/testimonial-3.jpg",
  You: "https://cdn.discordapp.com/embed/avatars/0.png",
};

interface UserAvatarProps {
  name: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ name }) => {
  const imageUrl = mockUsers[name] || mockUsers.You;
  return (
    <img
      src={imageUrl}
      alt={name}
      title={`Requested by: ${name}`}
      className="w-6 h-6 rounded-full object-cover shrink-0 cursor-help"
    />
  );
};