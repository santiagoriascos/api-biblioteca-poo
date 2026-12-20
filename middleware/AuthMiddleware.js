const { UnauthorizedError, ForbiddenError } = require("../errors/HttpError.js");

class AuthMiddleware {
  #authService;

  constructor({ authService }) {
    this.#authService = authService;
  }

  authenticate = (req, res, next) => {
    const authorization = req.headers.authorization ?? "";
    const [esquema, token] = authorization.split(" ");

    if (esquema !== "Bearer" || !token) {
      throw new UnauthorizedError("Se requiere autenticación");
    }

    const usuario = this.#authService.verificarToken(token);

    if (!usuario) {
      throw new UnauthorizedError("Token inválido");
    }

    req.usuario = usuario;
    req.token = token;
    next();
  };

  requireRole = (...roles) => {
    return (req, res, next) => {
      if (!req.usuario) {
        throw new UnauthorizedError("Se requiere autenticación");
      }

      if (!req.usuario.tieneRol(...roles)) {
        throw new ForbiddenError("No tienes permiso");
      }

      next();
    };
  };
}

module.exports = AuthMiddleware;
