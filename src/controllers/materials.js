import materialService from "../services/material.js";

class MaterialController {
  async addMaterial(req, res, next) {
    let resData = await materialService.addMaterial(req, next)

    if(resData){
        return res.status(resData.status).json(resData)
    }
  }

  async getMaterials(req, res, next) {
    let resData = await materialService.getMaterials(req, next)

    if(resData){
        return res.status(resData.status).json(resData)
    }
  }

  async updateMaterial(req, res, next) {
    let resData = await materialService.updateMaterial(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteMaterial(req, res, next) {
    let resData = await materialService.deleteMaterial(req, next);
    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const materialController = new MaterialController();
export default materialController;
