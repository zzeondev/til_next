import React from "react";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div>여기는 검색 레이아웃입니다.</div>
      {children}
    </div>
  );
}

export default Layout;
