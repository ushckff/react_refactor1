import { useState } from "react";

export default function TabView() {
  const [tab, setTab] = useState("profile");

  const handleClick = (tab) => {
    setTab(tab);
  };

  return (
    <div>
      <div>
        <button onClick={() => handleClick("profile")}>Профиль</button>
        <button onClick={() => handleClick("mesasages")}>Сообщения</button>
        <button onClick={() => handleClick("settings")}>Настройки</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {tab === "profile" && <p>Это ваш профиль</p>}
        {tab === "mesasages" && <p>У вас 5 новых сообщений</p>}
        {tab === "settings" && <p>Настройки аккаунта</p>}
      </div>
    </div>
  );
}
