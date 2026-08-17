"use client";

import {
  createContext,
  useContext,
  useState
} from "react";


const WorkspaceContext = createContext<any>(null);


export function WorkspaceProvider({
  children
}: {
  children: React.ReactNode
}) {

  const [workspace, setWorkspace] = useState({

    name: "DOCTOG Scrubs",

    type: "business",

    id: "457acc99-28f7-4bbd-ae6b-6448cc5e86c4"

  });


  return (

    <WorkspaceContext.Provider
      value={{
        workspace,
        setWorkspace
      }}
    >

      {children}

    </WorkspaceContext.Provider>

  );

}


export function useWorkspace(){

  return useContext(WorkspaceContext);

}