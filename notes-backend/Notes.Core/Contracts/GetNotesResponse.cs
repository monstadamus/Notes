using Notes.Core.Entities;

namespace Notes.Core.Contracts;

public record GetNotesResponse(List<NoteDto> notes);