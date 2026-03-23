import React from "react";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface MapleWindowProps {
  children: React.ReactNode;
}

const MapleWindow: React.FC<MapleWindowProps> = (props) => {
  const { children } = props;

  return (
    <Card className="w-auto border-2 rounded-none border-gray-400 gap-0 py-0">
      <CardHeader className="bg-blue-200 border-solid border-b-2 border-gray-400 p-1 rounded-none">
        <CardTitle className="flex gap-1 items-center">
          <Avatar className="w-5 h-5">
            <AvatarImage src="/images/maple-leaf.png" />
          </Avatar>
          <p className="text-lg font-normal text-black">MATCH CARDS</p>
        </CardTitle>
      </CardHeader>
      <CardContent className="border-solid border-b-2 border-gray-400 py-4 px-4">
        {children}
      </CardContent>
      <CardFooter className="px-2 py-3 justify-center rounded-none">
        <div>
          Copyright © 2024-2026{" "}
          <a
            href="https://github.com/castle2668"
            className="underline hover:text-maple-600"
          >
            Sean Huang
          </a>
          . All rights reserved.
        </div>
      </CardFooter>
    </Card>
  );
};

export default MapleWindow;
