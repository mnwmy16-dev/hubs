window.onerror=(m,u,l,c,e)=>{document.body.innerHTML="<pre style=color:red;padding:20px;font-size:14px;white-space:pre-wrap>"+m+"\n"+(e&&e.stack||"")+"</pre>";};
import React from "react"; import { createRoot } from "react-dom/client"; import VelouraApp from "./VelouraApp"; createRoot(document.getElementById("root")).render(<VelouraApp />);
