import React from "react";
import { Building2 } from "lucide-react";
import { Server } from "../../types/settings";

interface ServerListProps {
  servers: Server[];
  onSelectServer: (serverId: string) => void;
}

export const ServerList: React.FC<ServerListProps> = ({ servers, onSelectServer }) => {
  return (
    <div className="mt-[3rem] p-6 pb-24 text-gray-900 dark:text-white max-w-full overflow-hidden">
      <div className="mt-4 mb-6">
        <h1 className="text-3xl font-bold mb-1">Select a server to manage Kashima</h1>
        <p className="text-sm text-gray-400">Choose a guild from the icons below to configure its settings</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 mb-4">
        {servers.map((server) => {
          const initials = server.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

          return (
            <button
              key={server.id}
              onClick={() => onSelectServer(server.id)}
              className="flex flex-col items-center gap-2 group relative overflow-visible"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden cursor-pointer bg-[#2b2d31] text-gray-400 hover:bg-[#35373c] hover:text-white transition-all duration-200"
              >
                {server.icon && server.icon !== "null" ? (
                  <img
                    src={server.icon}
                    alt={server.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl font-semibold">{initials}</span>
                )}
              </div>

            
              {/* Tooltip */}
              <div className="mt-[10em] absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 bg-[#18181b] text-white text-xs font-medium px-3 py-1.5 rounded-md whitespace-nowrap shadow-lg top-[-40px] left-1/2 -translate-x-1/2">
                {server.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
