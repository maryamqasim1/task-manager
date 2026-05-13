using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private static List<TaskItem> _tasks = new();
    private static int _nextId = 1; // To keep track of the next ID to assign

    // GET /api/tasks
    [HttpGet]
    public IActionResult GetTasks()
    {
        return Ok(_tasks);
    }

    // POST /api/tasks
    [HttpPost]
    public IActionResult CreateTask([FromBody] TaskItem newTask)
    {
        var task = new TaskItem
        {
            ID = _nextId++,
            Title = newTask.Title,
            Completed = false,
            CreatedAt = DateTime.UtcNow
        };

        _tasks.Add(task);

        return CreatedAtAction(nameof(CreateTask), task);
    }

    // PATCH /api/tasks/{id}
    [HttpPatch("{id:int}")]
    public IActionResult UpdateTask(int id)
    {
        var task = _tasks.Find(x => x.ID == id);

        if (task == null)
            return NotFound();

        task.Completed = !task.Completed;

        return Ok(task);
    }

    // DELETE /api/tasks/{id}
    [HttpDelete("{id:int}")]
    public IActionResult DeleteTask(int id)
    {
        var task = _tasks.Find(x => x.ID == id);

        if (task == null)
            return NotFound();

        _tasks.Remove(task);

        return NoContent();
    }
}
