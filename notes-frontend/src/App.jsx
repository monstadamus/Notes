import CreateNoteForm from './components/CreateNoteForm';
import Note from './components/Note';
import Filters from './components/Filters';
import { useEffect, useState } from 'react';
import { fetchNotes, createNote, deleteNote, updateNote } from './services/notes';
import { Box, Flex } from '@chakra-ui/react';

function App() {
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState({
    search: "",
    sortItem: "date",
    sortOrder: "desc",
  });

  useEffect(() => {
    const fetchData = async () => {
      let notes = await fetchNotes(filter);
      setNotes(notes);
    };

    fetchData();
  }, [filter]);

  const onCreate = async (note) => {
    await createNote(note);
    let notes = await fetchNotes(filter);
    setNotes(notes);
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    let notes = await fetchNotes(filter);
    setNotes(notes);
  };

  const handleUpdate = async (id, updatedData) => {
    await updateNote(id, updatedData);
    let notes = await fetchNotes(filter);
    setNotes(notes);
  };

  return (
    <Flex
      minH="100vh"
      w="full"
      justify="center"
      align="flex-start"
      bg="aliceblue"
      p={8}
    >
      <Flex
        maxW="1200px"
        w="full"
        gap={12}
      >
        <Box flex="1" maxW="400px">
          <Flex direction="column" gap={10} position="sticky" top="8">
            <CreateNoteForm onCreate={onCreate} />
            <Filters filter={filter} setFilter={setFilter} />
          </Flex>
        </Box>

        <Box
          flex="1"
          maxW="600px"
          h="calc(100vh - 64px)"
          overflowY="auto"
          borderRadius="md"
          bg="white"
          p={4}
          boxShadow="md"
          css={{
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              background: '#ffffffff',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#c2c2c2ff',
              borderRadius: '4px',
            },
          }}
        >
          <Flex direction="column" gap={5}>
            {notes.map((n) => (
              <Note
                key={n.id}
                id={n.id}
                title={n.title}
                content={n.content}
                createdAt={n.createdAt}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </Flex>
        </Box>
      </Flex>
    </Flex>
  );
}

export default App;