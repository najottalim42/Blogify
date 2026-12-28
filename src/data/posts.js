import tech from '../assets/tech.svg'
import desk from '../assets/desk.svg'
import design from '../assets/design.svg'

// Barcha postlar shu yerda. Yangi post qo'shish uchun ro'yxatga yangi obyekt yozing.
const posts = [
  {
    id: 1,
    category: 'Technology',
    date: 'Nov 20, 2025',
    author: 'John Doe',
    image: tech,
    title: 'The Future of Web Development',
    description: 'Exploring the latest trends and technologies shaping the future of web development in 2025.',
    intro: 'The landscape of web development is constantly evolving, and 2025 promises to bring exciting new changes that will shape how we build and interact with web applications.',
    sections: [
      { title: 'Modern Frameworks and Tools', text: 'The rise of modern frameworks like React, Vue, and Svelte has revolutionized how developers approach building user interfaces. These tools provide powerful abstractions that make it easier to create complex, interactive applications while maintaining clean and maintainable code.' },
      { title: 'Performance and User Experience', text: 'Web performance has become more critical than ever. Users expect lightning-fast load times and smooth interactions. Modern web development focuses heavily on optimizing performance through techniques like code splitting, lazy loading, and efficient caching strategies.' },
      { title: 'The Rise of AI Integration', text: 'Artificial intelligence is becoming increasingly integrated into web applications, from chatbots and recommendation systems to advanced analytics and personalization features. This trend is only expected to grow as AI technologies become more accessible.' },
      { title: 'Web3 and Decentralization', text: 'The concept of Web3 and decentralized applications is gaining traction. Blockchain technology is being explored for various use cases beyond cryptocurrency, including identity management, content distribution, and more.' },
      { title: 'Conclusion', text: "The future of web development is bright and full of possibilities. By staying up to date with the latest technologies and best practices, developers can create amazing experiences that push the boundaries of what's possible on the web." },
    ],
  },
  {
    id: 2,
    category: 'Productivity',
    date: 'Nov 18, 2025',
    author: 'Jane Smith',
    image: desk,
    title: 'Mastering Productivity',
    description: 'Proven strategies and tools to boost your productivity and achieve your goals faster.',
    intro: 'Productivity is not about doing more things. It is about doing the right things with full attention.',
    sections: [
      { title: 'Plan Your Day', text: 'Write down the three most important tasks every morning and finish them before anything else.' },
      { title: 'Protect Your Focus', text: 'Turn off notifications and work in short, focused blocks with regular breaks.' },
    ],
  },
  {
    id: 3,
    category: 'Design',
    date: 'Nov 15, 2025',
    author: 'Alex Johnson',
    image: design,
    title: 'Design Principles That Matter',
    description: 'Essential design principles every creator should know to build stunning user experiences.',
    intro: 'Good design helps people understand a product without thinking too hard about it.',
    sections: [
      { title: 'Hierarchy', text: 'Size, weight and color show the reader what to look at first.' },
      { title: 'Consistency', text: 'Repeating the same spacing, colors and components makes an interface easy to learn.' },
    ],
  },
  {
    id: 4,
    category: 'Technology',
    date: 'Nov 12, 2025',
    author: 'John Doe',
    image: tech,
    title: 'Building Scalable Applications',
    description: 'Learn how to architect and build applications that can grow to millions of users.',
    intro: 'A scalable application keeps working well when the number of users grows.',
    sections: [
      { title: 'Keep It Modular', text: 'Split the code into small components and services that can be changed independently.' },
      { title: 'Measure First', text: 'Find the slow parts with real data before you optimize them.' },
    ],
  },
  {
    id: 5,
    category: 'Productivity',
    date: 'Nov 10, 2025',
    author: 'Jane Smith',
    image: desk,
    title: 'The Art of Remote Work',
    description: 'Tips and best practices for thriving in a remote work environment.',
    intro: 'Remote work gives freedom, but it also needs clear habits.',
    sections: [
      { title: 'Create a Workspace', text: 'A dedicated desk helps you separate work from rest.' },
      { title: 'Communicate Clearly', text: 'Share what you are doing and ask questions early.' },
    ],
  },
  {
    id: 6,
    category: 'Design',
    date: 'Nov 8, 2025',
    author: 'Alex Johnson',
    image: design,
    title: 'Color Theory in Digital Design',
    description: 'Understanding how color affects user perception and behavior in digital products.',
    intro: 'Color guides attention and sets the mood of a product.',
    sections: [
      { title: 'Choose a Palette', text: 'One main color, one accent and a few neutrals are enough for most interfaces.' },
      { title: 'Check Contrast', text: 'Text must stay easy to read for everyone.' },
    ],
  },
]

export default posts
