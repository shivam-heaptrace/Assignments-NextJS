// "use client";

// import { Suspense, useEffect } from "react";

// const SuspenseComponent = () => {
//   let values: {
//     name: string;
//     email: string;
//   }[] = [];
//   useEffect(() => {
//     setTimeout(() => {
//       for (let i = 1; i < 10; i++) {
//         const value = {
//           name: `user {i}`,
//           email: `user{i}@heptrace.com`,
//         };
//         values.push(value);
//       }
//     }, 4000);
//   }, []);

//   return (
//     <>
//       <ul>
//         {values ? (
//           values.map((value) => (
//             <li>
//               {value.name}-{value.email}
//             </li>
//           ))
//         ) : (
//           <h1>Loading...</h1>
//         )}
//       </ul>
//     </>
//   );
// };

// export default SuspenseComponent;

const getUsers = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return Array.from({ length: 10 }, (_, i) => ({
    name: `user ${i + 1}`,
    email: `user${i + 1}@heptrace.com`,
  }));
};

const SuspenseComponent = async () => {
  const users = await getUsers();

  return (
    <div>
      <h2>User List</h2>
      {users.map((user: { name: string; email: string }, index: number) => (
        <p key={index}>
          {user.name} - {user.email}
        </p>
      ))}
    </div>
  );
};

export default SuspenseComponent;
