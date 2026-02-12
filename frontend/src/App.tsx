import { LoginScreen } from "./components/LoginScreen";
import { ChatScreen } from "./components/ChatScreen";
import { useUser } from "./hooks/useUser";
import { useChat } from "./hooks/useChat";

const App = () => {
  const { user, join, logout } = useUser();
  const chat = useChat(user ?? "");

  if (user === null) {
    return <LoginScreen onJoin={join} />;
  }

  return (
    <ChatScreen
      username={user}
      messages={chat.messages}
      connected={chat.connected}
      connectionStatus={chat.connectionStatus}
      onReconnect={chat.reconnect}
      onSendMessage={chat.sendMessage}
      onLogout={logout}
    />
  );
};

export default App;
