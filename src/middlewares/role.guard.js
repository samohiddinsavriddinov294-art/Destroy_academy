import { ForbiddenError } from "../utils/error.js"

export default (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)){
            next(new ForbiddenError(403, 'You do not have a access'))
        }

        return next()
    }
}
