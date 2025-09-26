import { useState } from "react";

function Likes() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  return (
    <>
      <p>Contador de Likes: {likes}</p>
      <p>Contador de Dislikes: {dislikes}</p>
      <button onClick={() => setLikes(likes + 1)}>Curtir</button>
      <button onClick={() => setDislikes(dislikes + 1)}>Não curtir</button>
    </>
  );
}

export default Likes;
