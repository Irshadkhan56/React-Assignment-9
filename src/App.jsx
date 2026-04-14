import ProfileHeader from "./components/ProfileHeader";
import ProfileSidebar from "./components/ProfileSidebar";
import RepositoryList from "./components/RepositoryList";
import "./App.css";

const profileData = {
  avatarUrl: "https://avatars.githubusercontent.com/u/1024025?v=4",
  name: "Irshad ullah khan",
  username: "Irshad",
  bio: "Expert in HTML ,CSS ,JS , Bootstrap , React js ,",
  followers: "200k",
  following: "0",
  location: "Pakistan",
  website: "https://irshad56",
};

const repositories = [
  {
    repoName: "HTML",
    description: "HTML first project",
    language: "HTML",
    stars: "152k",
    children: "Open source project for the Public in html of table and Form",
  },
  {
    repoName: "CSS ",
    description: "Use alternate properties to build project",
    language: "CSS",
    stars: "4.5k",
    children: "Tool for style and arrangement and interaction",
  },
  {
    repoName: "Bootstrap",
    description: "Use Bootstrap classes to make websites",
    language: "Bootstrap",
    stars: "49k",
    children: "CSS framework for building responsive, mobile-first websites",
  },
  {
    repoName: "JavaScript",
    description: "Use JS to make website interactive ",
    language: "JavaScript",
    stars: "850",
    children: "Small utility repository for marks-checkup",
  },
  {
    repoName: "notes",
    description: "Personal notes and reminders",
    language: "Markdown",
    stars: "320",
    children: "Basic notes repository used for documentation and ideas",
  },
];

function App() {
  return (
    <div className="app-shell">
      <main className="profile-page">
        <div className="profile-main">
          <ProfileHeader
            name={profileData.name}
            username={profileData.username}
            bio={profileData.bio}
          />
          <RepositoryList repositories={repositories} />
        </div>
        <ProfileSidebar
          followers={profileData.followers}
          following={profileData.following}
          location={profileData.location}
          website={profileData.website}
        />
      </main>
    </div>
  );
}

export default App;
