using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Notes.Core.Contracts;
using Notes.Core.Entities;
using Notes.Infrastructure.DataAccess;

namespace Notes.Web.Controllers;

[ApiController]
[Route("[controller]")]
public class NotesController : ControllerBase
{
    private readonly NotesDbContext _dbContext;

    public NotesController(NotesDbContext dbContext)
    {
        _dbContext = dbContext;
    }
    
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateNoteRequest request, CancellationToken cancellationToken)
    {
        var note = new Note(request.Title, request.Content);
        await _dbContext.Notes.AddAsync(note, cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);
        
        return Ok(new NoteDto(note.Id, note.Title, note.Content, note.CreatedAt, note.UpdatedAt));
    }
    
    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] GetNotesRequest request, CancellationToken cancellationToken)
    {
        var notesQuery = _dbContext.Notes
            .Where(n => string.IsNullOrWhiteSpace(request.Search) ||
                        n.Title.ToLower().Contains(request.Search.ToLower()));
        
        Expression<Func<Note, object>> selectorKey = request.SortItem?.ToLower() switch
        {
            "date" => note => note.CreatedAt,
            "title" => note => note.Title,
            "updated" => note => note.UpdatedAt,
            _ => note => note.Id
        };

        notesQuery = request.SortOrder == "desc" 
            ? notesQuery.OrderByDescending(selectorKey) 
            : notesQuery.OrderBy(selectorKey);
        
        var noteDtos = await notesQuery
            .Select(n => new NoteDto(n.Id, n.Title, n.Content, n.CreatedAt,  n.UpdatedAt))
            .ToListAsync(cancellationToken);
        
        return Ok(new GetNotesResponse(noteDtos));
    }
    
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        var note = await _dbContext.Notes.FindAsync(new object[] { id }, cancellationToken);
        if (note == null)
        {
            return NotFound();
        }

        _dbContext.Notes.Remove(note);
        await _dbContext.SaveChangesAsync(cancellationToken);
    
        return NoContent();
    }
    
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateNoteRequest request, CancellationToken cancellationToken)
    {
        var note = await _dbContext.Notes.FindAsync(new object[] { id }, cancellationToken);
        if (note == null)
        {
            return NotFound();
        }
        
        note.Title = request.Title;
        note.Content = request.Content;
        note.UpdatedAt = DateTime.UtcNow;
        
        await _dbContext.SaveChangesAsync(cancellationToken);
        return NoContent();
    }
}