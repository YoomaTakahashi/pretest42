const express = require('express')
const bc = require('bcrypt')
const db = require("../../db")
const {verifyToken,requireRole} = require('../../Middleware/authmiddleware')
const crypto = require('crypto')
const router = express.Router()

router.get('/:id_eva',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
    try {
        const {id_eva} = req.params
        const [rows] = await db.query(`select * from tb_member m,tb_eva e,tb_commit c where c.id_eva = ? and c.id_eva = e.id_eva and c.id_member = m.id_member order by c.id_commit desc`,[id_eva])
        res.json(rows)
    } catch (error) {
        console.error("Error get",error);
        res.status(500).json({message:'Error get'})
    }
})

module.exports = router