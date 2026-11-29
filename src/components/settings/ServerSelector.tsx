import React, { useState, useRef } from "react";
import { ChevronLeft, Building2 } from "lucide-react";
import { Server } from "../../types/settings";

interface ServerSelectorProps {
  servers: Server[];
  selectedServerId?: string;
  activeServerId: string;
  onSelectServer: (serverId: string) => void;
  onBack?: () => void;
}

export const ServerSelector: React.FC<ServerSelectorProps> = ({
  servers,
  selectedServerId,
  activeServerId,
  onSelectServer,
  onBack,
}) => {
  if (selectedServerId) {
    const selectedServer = servers.find((s) => s.id === selectedServerId);
    if (!selectedServer) return null;

    return (
      <>
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="flex-shrink-0 w-12 h-12 rounded-full bg-[#2b2d31] text-gray-400 hover:bg-[#35373c] hover:text-white transition-all duration-200 flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-[#2b2d31] flex items-center justify-center">
              {selectedServer.icon && selectedServer.icon !== "null" ? (
                <img
                  src={selectedServer.icon}
                  alt={selectedServer.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-semibold text-gray-400">
                  {selectedServer.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </span>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-400">Editing</p>
              <p className="font-semibold">{selectedServer.name}</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="mt-4 mb-6">
        <h1 className="text-3xl font-bold mb-1">Select a server to manage Kashima</h1>
        <p className="text-sm text-gray-400">Choose a guild from the icons below to configure its settings</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 mb-4 overflow-hidden relative">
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
              className="flex flex-col items-center gap-2 group relative"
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

              {/* Server name */}
              <p className="text-xs text-gray-400 group-hover:text-white transition-colors truncate max-w-[80px] text-center">
                {server.name}
              </p>

              {/* Tooltip */}
              <div className="absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 bg-[#18181b] text-white text-xs font-medium px-3 py-1.5 rounded-md whitespace-nowrap shadow-lg">
                {server.name}
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
};
