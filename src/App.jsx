import Profile from './components/Profile/Profile'; 

export default function App() {
  return (
    <div className="container">
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
      />
          </div>
  );
}