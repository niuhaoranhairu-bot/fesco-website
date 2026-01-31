#!/usr/bin/env node

/**
 * Seedream 4.5 图片生成器
 * 来源：豆包大模型 - 火山方舟
 * API Key: df0af5fc-1f1c-4bc9-9778-d2165fb0e8dd
 * 
 * 使用说明：
 * 1. 在火山方舟控制台查看API文档获取正确的模型名称和端点
 * 2. 运行: node seedream-images.js
 */

const API_KEY = "df0af5fc-1f1c-4bc9-9778-d2165fb0e8dd";
const API_BASE = "https://ark.cn-beijing.volces.com";

// 预设的商务场景提示词
const PROMPTS = {
    "business-building": {
        prompt: "现代商务大厦，玻璃幕墙，北京城市背景，专业摄影风格，高清，商务办公，简约大气",
        output: "images/hero-bg.jpg"
    },
    "handshake": {
        prompt: "商务握手场景，两位商务人士握手，西装革履，友好合作氛围，专业摄影，高清，商务背景",
        output: "images/handshake.jpg"
    },
    "team-meeting": {
        prompt: "商务会议场景，团队协作，多元化团队，白领人士围坐在会议桌旁，现代办公室，专业摄影，高清",
        output: "images/team-meeting.jpg"
    },
    "office-scene": {
        prompt: "现代办公室内景，明亮舒适的商务办公环境，现代简约设计，专业摄影，高清，商务氛围",
        output: "images/office.jpg"
    },
    "diversity-team": {
        prompt: "多元化商务团队，职场人士，协作交流，现代企业氛围，专业摄影，高清，商务正装",
        output: "images/diversity-team.jpg"
    }
};

// 尝试过的模型名称（都不对）
const TRIED_MODELS = [
    "seedream-4.5",
    "doubao-seedream-4-5", 
    "seedream_4_5",
    "seedream4.5",
    "doubao-seedream-4.5"
];

async function generateImage(key, modelName = "doubao-seedream-4-5") {
    const config = PROMPTS[key];
    console.log(`\n🎨 Generating: ${key}`);
    console.log(`📝 Prompt: ${config.prompt}`);
    console.log(`🔧 Model: ${modelName}`);
    
    try {
        const response = await fetch(`${API_BASE}/api/v3/images/generations`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: modelName,
                prompt: config.prompt,
                image_size: "1024x1024",
                quality: "high",
                n: 1
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            console.log(`✅ Success! Image URL: ${data.data?.[0]?.url || JSON.stringify(data)}`);
            return data;
        } else {
            console.log(`❌ Error: ${data.code} - ${data.message}`);
            return null;
        }
    } catch (error) {
        console.log(`❌ Failed: ${error.message}`);
        return null;
    }
}

async function testAllModels() {
    console.log("🔍 Testing different model names...\n");
    
    for (const model of TRIED_MODELS) {
        console.log(`Testing model: ${model}`);
        const result = await generateImage("business-building", model);
        if (result && !result.error) {
            console.log(`\n🎉 Found working model: ${model}`);
            return model;
        }
    }
    
    console.log("\n⚠️ None of the tested model names worked.");
    console.log("\n📋 Please check:");
    console.log("1. 登录火山方舟控制台: https://console.volcengine.com/ark/region:ark+cn-beijing/model/detail?Id=doubao-seedream-4-5");
    console.log("2. 查看API文档获取正确的模型名称");
    console.log("3. 或者查看在线文档: https://www.volcengine.com/docs/6791/1366569");
    
    return null;
}

// 运行测试
testAllModels();

module.exports = { generateImage, PROMPTS, testAllModels };
