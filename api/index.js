const express = require('express');
const mongoose = require('mongoose');
const path = require('path')

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const MongoURI = process.env.MONGODB_URI;

mongoose.connect(MongoURI)
.then(() => {
    console.log('Connected to MongoDB')
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    email: String,
})

const User = mongoose.model('User', UserSchema);
app.get('/api/users', async (req, res)=>{
    res.json({message:"API is working"});
})

app.post('/api/register', async (req, res)=>{
    try {
        const {username, password, verPassword, email} = req.body

        if (!username || !password || !verPassword || !email) {
            return res.json({ success: false, message: "Vui lòng nhập đủ tài khoản và mật khẩu!" });
        }
        
        if (verPassword !== password) {
            return res.json({ success: false, message: "Vui lòng nhập khớp mật khẩu!" });
        }

        const existingUser = await User.findOne({ username: username });
        if (existingUser) {
            return res.json({ success: false, message: "Tên tài khoản này đã có người dùng!" });
        }

        await User.create({username, password, email});
        res.json({
            message: "User created successfully",
            success: true,
        })
    } catch(err) {
        res.json({message: "Error", error: err})
    }
})

app.post('/api/login', async (req, res)=>{
    try {
        const {username, password} = req.body

        const user = await User.findOne({ username: username, password: password });

        if (!user) {
            return res.json({ success: false, message: "Sai tên đăng nhập hoặc mật khẩu"})
        }

        res.json({
            success: true,
            message: "Đăng nhập thành công",
            username: user.username
        });
    } catch (error) {
        res.json({ success: false, message: "Lỗi server khi đăng nhập"})
    }
})

app.post('/api/checkLogin', async (req, res)=>{
    try {
        const {username} = req.body

        const user = await User.findOne({ username: username });

        if (!user) {
            return res.json({ success: false, message: "Không tìm thấy tài khoản đăng nhập"})
        }

        res.json({
            success: true,
            message: "Đăng nhập thành công",
            username: user.username
        });
    } catch (error) {
        res.json({ success: false, message: "Lỗi server khi đăng nhập"})
    }
})

app.post('/api/forgotPass', async (req, res)=>{
    try {
        const {username, email} = req.body;

        console.log("API nhận được:");
        console.log("Username:", username);
        console.log("Email:", email);

        const user = await User.findOne({ username: username, email: email });

        console.log("Kết quả tìm kiếm:", user);

        if (!user) {
            return res.json({ success: false, message: "Không tìm thấy tài khoản phù hợp" });
        }

        return res.json({
            success: true,
            message: "Gửi thành công"
        });

    } catch (error) {
        console.error(error);
        return res.json({ success: false,message: "Lỗi server"});
    }
});

if (!process.env.VERCEL){
    app.listen(3000,() => {
        console.log("Server is running by link: http://localhost:3000/index.html");
    })
}
module.exports = app;