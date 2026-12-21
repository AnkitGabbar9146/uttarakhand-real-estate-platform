import { useEffect } from "react";

function PageTitle() {
  useEffect(() => {
    document.title = "Uttarakhand Real Estate Project";
  }, []);

  return null;
}

export default PageTitle;