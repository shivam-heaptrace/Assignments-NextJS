let userList = [
  {
    id: "1",
    email: "user101@test.com",
  },
  {
    id: "2",
    email: "user102@test.com",
  },
  {
    id: "3",
    email: "user103@test.com",
  },
];

function generateUsers() {
  for (let i = 0; i < 100; i++) {
    let _id = userList.length + 1;
    userList.push({ id: _id.toString(), email: `user${_id}@test.com` });
  }
}

generateUsers();

export default userList;
