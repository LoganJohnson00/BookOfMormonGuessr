using System.Collections.Concurrent;
using Backend.Models;
using Backend.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();
app.UseCors();

// Resolve data path
var dataPath = Path.Combine(app.Environment.ContentRootPath, "..", "data", "book-of-mormon.json");
if (!File.Exists(dataPath))
    throw new FileNotFoundException($"Scripture data not found at {dataPath}");

var scripture = new ScriptureService(dataPath);
Console.WriteLine($"Loaded {scripture.TotalVerses} verses");

// In-memory game sessions: GameId -> list of round target absolute indices
var games = new ConcurrentDictionary<string, List<int>>();

// GET /api/structure — book/chapter/verse counts for the picker
app.MapGet("/api/structure", () => Results.Ok(scripture.GetStructure()));

// POST /api/game/new — start a new 5-round game
app.MapPost("/api/game/new", () =>
{
    var gameId = Guid.NewGuid().ToString("N")[..8];
    var rounds = new List<int>();

    for (var i = 0; i < 5; i++)
    {
        var (target, _, _) = scripture.GetRandomVerseWithContext();
        rounds.Add(target.AbsoluteIndex);
    }

    games[gameId] = rounds;

    var (first, before, after) = scripture.GetVerseWithContext(rounds[0]);

    return Results.Ok(new NewGameResponse
    {
        GameId = gameId,
        FirstVerse = BuildVerseResponse(1, first, before, after)
    });
});

// GET /api/game/{gameId}/round/{round} — get verse for a specific round
app.MapGet("/api/game/{gameId}/round/{round:int}", (string gameId, int round) =>
{
    if (!games.TryGetValue(gameId, out var rounds))
        return Results.NotFound("Game not found");

    if (round < 1 || round > 5)
        return Results.BadRequest("Round must be 1-5");

    var (target, before, after) = scripture.GetVerseWithContext(rounds[round - 1]);
    return Results.Ok(BuildVerseResponse(round, target, before, after));
});

// POST /api/game/{gameId}/guess — submit a guess
app.MapPost("/api/game/{gameId}/guess", (string gameId, GuessRequest guess) =>
{
    if (!games.TryGetValue(gameId, out _))
        return Results.NotFound("Game not found");

    var result = scripture.CalculateScore(
        guess.ActualAbsoluteIndex,
        guess.Book,
        guess.Chapter,
        guess.Verse);

    return Results.Ok(result);
});

app.Run();

static VerseResponse BuildVerseResponse(int round, FlatVerse target, List<FlatVerse> before, List<FlatVerse> after)
{
    return new VerseResponse
    {
        Round = round,
        TargetReference = target.Reference,
        TargetText = target.Text,
        AbsoluteIndex = target.AbsoluteIndex,
        ContextBefore = before.Select(v => new ContextVerse
        {
            Reference = v.Reference,
            Text = v.Text
        }).ToList(),
        ContextAfter = after.Select(v => new ContextVerse
        {
            Reference = v.Reference,
            Text = v.Text
        }).ToList()
    };
}
