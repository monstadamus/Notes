import {
  Button,
  Input,
  Textarea,
  Heading,
  useToast,
  Box,
} from "@chakra-ui/react";
import { useState } from "react";

export default function CreateNoteForm({ onCreate }) {
  const [note, setNote] = useState({ title: "", content: "" });
  const [isError, setIsError] = useState(false);
  const toast = useToast();

  const onSubmit = (e) => {
    e.preventDefault();

    if (!note.title.trim() || !note.content.trim()) {
      setIsError(true);
      toast({
        title: "Ошибка",
        description: "Заполните все поля",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });

      setTimeout(() => setIsError(false), 2000);
      return;
    }

    onCreate(note);
    setNote({ title: "", content: "" });
    setIsError(false);
  };

  return (
    <Box as="form" onSubmit={onSubmit} className="w-full flex flex-col gap-3">
      <Heading
        as="h3"
        size="lg"
        fontWeight="bold"
        color="blackAlpha.800"
        textAlign="center"
      >
        Создание заметки
      </Heading>

      <Input
        background="white"
        textColor="black"
        placeholder="Название"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
        focusBorderColor={isError ? "red.500" : "blue.500"}
        borderColor={isError ? "red.300" : "gray.300"}
        borderWidth={2}
        _placeholder={{ color: "gray.500" }}
        _hover={{ borderColor: "gray.400" }}
      />

      <Textarea
        background="white"
        textColor="black"
        placeholder="Содержание"
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
        focusBorderColor={isError ? "red.500" : "blue.500"}
        borderColor={isError ? "red.300" : "gray.300"}
        borderWidth={2}
        _placeholder={{ color: "gray.500" }}
        _hover={{ borderColor: "gray.400" }}
      />

      <Button
        type="submit"
        bg={isError ? "red.400" : "#5ca0dfff"}
        color="white"
        _hover={{
          bg: isError ? "red.500" : "blue.300",
          transform: "scale(1.02)",
          boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.6)",
          transition: "all 0.2s",
        }}
        _active={{
          transform: "scale(0.98)",
        }}
        animation={isError ? "shake 0.5s" : "none"}
      >
        Создать
      </Button>
    </Box>
  );
}
