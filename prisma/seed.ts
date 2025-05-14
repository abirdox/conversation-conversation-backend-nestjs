// // prisma/seed.ts
// import { PrismaClient } from './generated/client';
// // import { PrismaClient } from '@prisma/client';
// import { faker } from '@faker-js/faker';

// const prisma = new PrismaClient();

// async function main() {
//   // Create 20 users
//   const users = [];
//   for (let i = 0; i < 20; i++) {
//     const user = await prisma.platformUser.create({
//       data: {
//         displayName: faker.person.fullName(),
//         profilePicture: faker.image.avatar(),
//         bio: faker.lorem.sentence(),
//       },
//     });
//     users.push(user);
//   }

//   // Create 5 groups
//   const groups = [];
//   for (let i = 0; i < 5; i++) {
//     const group = await prisma.group.create({
//       data: {
//         name: faker.company.name(),
//         description: faker.company.catchPhrase(),
//         createdById: users[i % users.length].id,
//       },
//     });
//     groups.push(group);
//   }

//   // Add users to groups
//   for (const group of groups) {
//     const memberCount = faker.number.int({ min: 3, max: 10 });
//     const shuffledUsers = faker.helpers.shuffle(users);
//     for (let i = 0; i < memberCount; i++) {
//       await prisma.groupMember.create({
//         data: {
//           groupId: group.id,
//           userId: shuffledUsers[i].id,
//           role: i === 0 ? 'admin' : 'member',
//         },
//       });
//     }
//   }

//   // Create connections between users
//   for (let i = 0; i < 50; i++) {
//     const requester = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     let addressee = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     while (addressee.id === requester.id) {
//       addressee = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     }
//     await prisma.connection.create({
//       data: {
//         requesterId: requester.id,
//         addresseeId: addressee.id,
//         type: faker.helpers.arrayElement(['friend', 'block', 'mute', 'follow']),
//         status: faker.helpers.arrayElement(['pending', 'accepted', 'rejected', 'blocked']),
//       },
//     });
//   }

//   // Create messages
//   for (let i = 0; i < 100; i++) {
//     const sender = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     const isGroup = faker.datatype.boolean();
//     if (isGroup) {
//       const group = groups[faker.number.int({ min: 0, max: groups.length - 1 })];
//       await prisma.message.create({
//         data: {
//           senderId: sender.id,
//           receiverId: group.id,
//           isGroup: true,
//           content: faker.lorem.sentence(),
//           messageType: 'text',
//         },
//       });
//     } else {
//       let receiver = users[faker.number.int({ min: 0, max: users.length - 1 })];
//       while (receiver.id === sender.id) {
//         receiver = users[faker.number.int({ min: 0, max: users.length - 1 })];
//       }
//       await prisma.message.create({
//         data: {
//           senderId: sender.id,
//           receiverId: receiver.id,
//           isGroup: false,
//           content: faker.lorem.sentence(),
//           messageType: 'text',
//         },
//       });
//     }
//   }

//   // Create calls
//   for (let i = 0; i < 30; i++) {
//     const caller = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     let receiver = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     while (receiver.id === caller.id) {
//       receiver = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     }
//     await prisma.call.create({
//       data: {
//         callerId: caller.id,
//         receiverId: receiver.id,
//         callType: faker.helpers.arrayElement(['audio', 'video']),
//         status: faker.helpers.arrayElement(['missed', 'accepted', 'rejected', 'ended']),
//         startedAt: faker.date.recent(),
//         endedAt: faker.date.recent(),
//       },
//     });
//   }

//   // Create media files
//   for (let i = 0; i < 50; i++) {
//     const user = users[faker.number.int({ min: 0, max: users.length - 1 })];
//     await prisma.mediaFile.create({
//       data: {
//         uploadedById: user.id,
//         fileUrl: faker.image.url(),
//         mediaType: faker.helpers.arrayElement(['image', 'video', 'audio']),
//       },
//     });
//   }

//   console.log('Seeding completed.');
// }

// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
