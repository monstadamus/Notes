import {
  Card, CardHeader, CardBody, CardFooter,
  Heading, Text, Divider, Flex,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter,
  Input, Textarea, Button, useToast,
  AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter,
  Box
} from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import moment from 'moment';
import { useState, useRef, useEffect } from 'react';

export default function Note({
  id,
  title,
  content,
  createdAt,
  updatedAt,
  onDelete,
  onUpdate
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const [draftContent, setDraftContent] = useState(content);
  const [hasChanges, setHasChanges] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const toast = useToast();
  const cancelRef = useRef();

  // Синхронизация с пропсами
  useEffect(() => {
    setDraftTitle(title);
    setDraftContent(content);
  }, [title, content]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (hasChanges) {
      const shouldSave = window.confirm('У вас есть несохраненные изменения. Сохранить?');
      if (shouldSave) {
        handleSave();
      }
    }
    setIsModalOpen(false);
  };

  const handleSave = async () => {
    try {
      await onUpdate(id, {
        title: draftTitle,
        content: draftContent
      });
      setHasChanges(false);
      toast({
        title: 'Заметка обновлена',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Ошибка при обновлении',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'title') {
      setDraftTitle(value);
    } else {
      setDraftContent(value);
    }
    setHasChanges(true);
  };

  const handleDelete = async () => {
    try {
      await onDelete(id);
      toast({
        title: 'Заметка удалена',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Ошибка при удалении',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    } finally {
      setIsDeleteDialogOpen(false);
    }
  };

  return (
    <>
      <Card
        variant="outline"
        bg="white"
        borderColor={isHovered ? "blue.300" : "gray.200"}
        borderWidth="1px"
        boxShadow="sm"
        _hover={{
          boxShadow: "md",
          transform: "translateY(-2px)",
          borderColor: "blue.300",
          transition: "all 0.2s",
        }}
        onClick={handleOpenModal}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        cursor="pointer"
      >
        <CardHeader pb={2}>
          <Heading size="md" color="black" fontWeight="600">
            {title}
          </Heading>
        </CardHeader>
        <Divider borderColor="gray.100" />
        <CardBody py={3}>
          <Text color="gray.800" whiteSpace="pre-line" noOfLines={3}>
            {content}
          </Text>
        </CardBody>
        <Divider borderColor="gray.200" />
        <CardFooter pt={2}>
          <Flex direction="column" gap={1}>
            <Text fontSize="sm" color="gray.600">
              Обновлено: {moment(updatedAt).format("DD.MM.YYYY HH:mm")}
            </Text>
            <Text fontSize="sm" color="gray.600">
              Создано: {moment(createdAt).format("DD.MM.YYYY HH:mm")}
            </Text>
          </Flex>
        </CardFooter>
      </Card>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} size="xl">
        <ModalOverlay />
        <ModalContent bg="white" textColor="black">
          <ModalHeader borderBottomWidth="2px">
            <Input
              name="title"
              value={draftTitle}
              onChange={handleChange}
              fontSize="2xl"
              fontWeight="bold"
              variant="unstyled"
              placeholder="Название заметки"
              _placeholder={{ color: "gray.300" }}
            />
          </ModalHeader>
          <ModalBody py={4}>
            <Textarea
              name="content"
              value={draftContent}
              onChange={handleChange}
              textColor="black"
              placeholder="Содержание"
              _placeholder={{ color: "gray.300" }}
              variant="unstyled"
              minH="50vh"
              fontSize="md"
              resize="none"
            />
          </ModalBody>
          <ModalFooter borderTopWidth="1px" justifyContent="space-between">
            <Box>
              <Text fontSize="sm" color={hasChanges ? "orange.500" : "green.500"}>
                {hasChanges ? "Есть несохраненные изменения" : "Все изменения сохранены"}
              </Text>
            </Box>
            <Flex gap={2}>
              {hasChanges && (
                <Button colorScheme="blue" onClick={handleSave}>
                  Сохранить
                </Button>
              )}
              <Button
                colorScheme="red"
                onClick={() => setIsDeleteDialogOpen(true)}
                leftIcon={<DeleteIcon />}
              >
                Удалить
              </Button>
            </Flex>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <AlertDialog
        isOpen={isDeleteDialogOpen}
        leastDestructiveRef={cancelRef}
        onClose={() => setIsDeleteDialogOpen(false)}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Удаление заметки
            </AlertDialogHeader>
            <AlertDialogBody>
              Вы уверены, что хотите удалить заметку "{title}"? Это действие нельзя отменить.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={() => setIsDeleteDialogOpen(false)}>
                Отмена
              </Button>
              <Button colorScheme="red" onClick={handleDelete} ml={3}>
                Удалить
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
}