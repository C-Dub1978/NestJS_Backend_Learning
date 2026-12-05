import { Controller, Get } from "@nestjs/common";

@Controller('/app') // This is a decorator that marks the class as a controller in NestJS. It allows you to define routes and handle incoming requests.
// IF you pass a value to the controller decoratoor, ALL routes defined in it will have to be prefixed with the value you pass into the @Controller decorator.
// in this case, its going to be http://myserverurl/app/ and then whatever the child route is......
export class AppController {
    // Each method is designed to handle one specific request type (GET, POST, etc.) and is decorated with the appropriate HTTP method decorator (e.g., @Get(), @Post()).
    @Get('/hi') // Technically this is called a signle route
    getRootRoute() {
        return 'Hello NestJS!!';
    }

    @Get('/bye')
    getBye() {
        return 'Bye NestJS!!';
    }
}
