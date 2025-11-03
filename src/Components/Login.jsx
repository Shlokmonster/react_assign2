import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div>
      <h1>Login Status</h1>
      {isLoggedIn ? (
        <p>Welcome, User</p>
      ) : (
        <p>Please Login</p>
      )}
    </div>
  );
}

export default LoginStatus;
