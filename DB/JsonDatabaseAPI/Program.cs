var builder = WebApplication.CreateBuilder(args);

// Define una política de CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("PermitirTodos", policy =>
    {
        policy.AllowAnyOrigin()   // Permite cualquier origen
              .AllowAnyMethod()   // Permite cualquier método HTTP (GET, POST, etc.)
              .AllowAnyHeader();  // Permite cualquier encabezado
    });
});

// Agregar servicios de controladores al contenedor.
builder.Services.AddControllers();  // Añade soporte para controladores

// Si deseas mantener Swagger para la documentación de la API
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configurar el pipeline de la aplicación.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

// Aplica la política de CORS
app.UseCors("PermitirTodos");  // Aplica la política que acabamos de definir

app.MapControllers();  // Configura el mapeo de controladores para las rutas de la API

app.Run();
