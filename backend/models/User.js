const mg = require("mongoose")

const bc = require("bcryptjs")

const UserSchema = new mg.Schema(
    {
        fullName: {type: String , required : true},
        email: {type: String , required : true , unique:true},
        password: {type: String , required : true},
        profileImageUrl: {type: String , default : null},
    },
    {timestamps:true}
)

UserSchema.pre(
    'save', async function (next) {
        if(!this.isModified('password')) return next();
        this.password = await bc.hash(this.password , 10);
        next();
    }
)

UserSchema.methods.comparePassword = async function (candidatePassword) {
    return await bc.compare(candidatePassword,this.password)
}

module.exports = mg.model("User" , UserSchema)