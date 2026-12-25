import React from "react";
import LoadingSpinner from "./laoding";

function FallbackLoading() {
  return (
    <div className="w-full h-36 flex items-center justify-center">
      <LoadingSpinner />
    </div>
  );
}

export default FallbackLoading;
