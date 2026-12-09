// Store the API URL in a constant (normalized without a trailing slash)
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api".replace(/\/+$/, "");

// Helper to fetch and parse the full JSON payload safely
async function fetchLibraryData() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
}

// 1. Use fetch() with .then() to get all books and log them to the console
fetch(API_URL)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    console.log("All books (.then):", data.books);
  })
  .catch((error) => {
    console.error("Friendly error: Unable to load books via .then().", error.message);
  });

// 2. Rewrite the same request as an async function using async/await
async function getAllBooks() {
  try {
    const data = await fetchLibraryData();
    console.log("All books (async/await):", data.books);
    return data.books;
  } catch (error) {
    console.log("Friendly error: Unable to load all books.", error.message);
  }
}

// 3. Fetch/find a single book by its id and log its title and year using a template literal
async function getBookById(id) {
  try {
    const data = await fetchLibraryData();
    const book = data.books.find((item) => item.id === id);

    if (!book) {
      throw new Error(`Book with id ${id} not found (404).`);
    }

    console.log(`Book: "${book.title}" (${book.year})`);
    return book;
  } catch (error) {
    console.log(`Friendly error: Could not find book #${id}. (${error.message})`);
  }
}

// 4. Fetch authors and members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    const [authorsRes, membersRes] = await Promise.all([
      fetch(API_URL),
      fetch(API_URL),
    ]);

    if (!authorsRes.ok || !membersRes.ok) {
      throw new Error("One or more requests failed.");
    }

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json(),
    ]);

    console.log("Authors:", authorsData.authors);
    console.log("Members:", membersData.members);
    return { authors: authorsData.authors, members: membersData.members };
  } catch (error) {
    console.log("Friendly error: Could not load authors and members.", error.message);
  }
}

// Run the functions
getAllBooks();
getBookById(4);    // Logs: Book: "The Hobbit" (1937)
getBookById(999);  // Triggers friendly error because id 999 does not exist
getAuthorsAndMembers();