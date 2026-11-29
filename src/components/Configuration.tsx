import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ServerList } from "./settings/ServerList";
import { ServerConfig } from "./settings/ServerConfig";
import { mockServers } from "../data/mockData";

const Configuration: React.FC = () => {
  const { serverId } = useParams<{ serverId: string }>();
  const navigate = useNavigate();

  if (serverId) {
    return <ServerConfig serverId={serverId} />;
  }

  return (
    <ServerList
      servers={mockServers}
      onSelectServer={(serverId) => navigate(`/dashboard/${serverId}`)}
    />
  );
};

export default Configuration;
