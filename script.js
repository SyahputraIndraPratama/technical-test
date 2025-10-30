async function loadChat() {
  const res = await fetch('chat_room_endpoint.json');
  const data = await res.json();
  const chat = data.results[0];
  const chatBox = document.getElementById('chatBox');
  const chatHeader = document.getElementById('chatHeader');

  // Header Room Info
  chatHeader.innerHTML = `
    <img src="${chat.room.image_url}" alt="Room Image">
    <div>
      <h3>${chat.room.name}</h3>
      <small>${chat.room.participant.length} Participants</small>
    </div>
  `;

  // Menampilkan pesan
  chat.comments.forEach(msg => {
    const div = document.createElement('div');
    const isCustomer = msg.sender === 'customer@mail.com';
    div.className = `message ${isCustomer ? 'sent' : 'received'}`;
    
    let content = `<p><strong>${msg.sender}</strong></p><p>${msg.message}</p>`;

    // Tambahan tipe pesan
    if (msg.type === "image") {
      content += `<img src="${msg.media_url}" alt="Image message">`;
    } else if (msg.type === "video") {
      content += `<video controls src="${msg.media_url}"></video>`;
    } else if (msg.type === "pdf") {
      content += `<a href="${msg.media_url}" target="_blank">📄 View PDF</a>`;
    }

    div.innerHTML = content;
    chatBox.appendChild(div);
  });
}

loadChat();
