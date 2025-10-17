import leluconModel from "../model/leluconModel.js"

export const listLelucon = async (req,res) => {
    try {
        const data = await leluconModel.find({})

        res.status(200).json({
            message: "Daftar Lelucon",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            message: error,
            data: null 
        })
    }
}

export const createLeucon = async (req,res) => {
    try {
        const request = req.body
        console.log(request)
        const response = await leluconModel.create({
            joke: request.joke,
            punchline: request.punchline,
            category: request.category
        })

        res.status(201).json({
            message: "Lelucon berhasil ditambahkan",
            data: response
        })
    } catch (error) {
        res.status(500).json({
            joke: error ,
            punchline: error,
            category: error,
            data: null 
        })
    }
}

export const updateLelucon = async (req,res) => {
    try {
        const id = req.params?.id
        const request = req.body

        if(!id) {
            return res.status(500).json({
                message: "Lelucon wajib diisi",
                data: response
            })
        }
        console.log(request)
        const response = await leluconModel.findByIdAndUpdate(id, {
            joke: request.joke,
            punchline: request.punchline,
            category: request.category
        })

        if(!response) {
            return res.status(500).json({
                message: "Lelucon gagal diupdate",
                data: response 
            })
        }

        return res.status(200).json({
                message: "Lelucon berhasil diupdate",
                data: response 
            })

        } catch (error) {
            res.status(500).json({
            message: error,
            data: null 
        })
    }
}

export const deleteLelucon = async (req,res) => {
    try {
        const id = req.params.id
        
        if(!id) {
            res.status(204).json({
                message: "Lelucon wajib diisi",
                data: response
            })
        }

        const response = await leluconModel.findByIdAndDelete(id)

        if(response) {
            res.status(500).json({
                message: "Lelucon berhasil dihapus",
                data: null 
            })
        }

        return res.status(404).json({
            message: "Lelucon Tidak Ditemukan",
            data: null
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data: null 
        })
    }
}