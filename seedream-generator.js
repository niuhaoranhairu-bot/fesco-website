#!/usr/bin/env node

/**
 * Seedream 4.5 图片生成脚本
 * 来源：豆包大模型 - 火山方舟
 */

const API_KEY = "df0af5fc-1f1c-4bc9-9778-d2165fb0e8dd";
const API_BASE = "https://ark.cn-beijing.volces.com/api/v3";

// 可能的API端点
const ENDPOINTS = [
    "/text_to_image",
    "/images/generate", 
    "/text2image",
    "/image/generate",
    "/v1/images/generations",
    "/image/text2img"
];

const PROMPTS = {
    "business-building": "现代商务大厦，玻璃幕墙，北京城市背景，专业摄影风格，高清，商务办公",
    "handshake": "商务握手，西装革履，专业摄影，友好合作氛围，高清，商务场景",
    "team-meeting": "商务会议场景，团队协作，白领人士，专业摄影，高清，现代办公室",
    "office-scene": "现代办公室内景，商务办公氛围，专业摄影，高清，明亮舒适",
    "diversity-team": "多元化团队，商务正装，协作交流，专业摄影，高清，现代企业"
};

async function testEndpoint(endpoint) {
    try {
        const response = await fetch(API_BASE + endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "seedream-4.5",
                prompt: PROMPTS["business-building"],
                image_size: "1024x1024",
                quality: "high"
            })
        });
        
        const data = await response.json();
        console.log(`\n${endpoint}:`);
        console.log("Status:", response.status);
        console.log("Response:", JSON.stringify(data, null, 2));
        
        return { endpoint, status: response.status, data };
    } catch (error) {
        console.log(`${endpoint}: Error - ${error.message}`);
        return { endpoint, status: "error", error: error.message };
    }
}

async function testAllEndpoints() {
    console.log("🔍 Testing Seedream 4.5 API endpoints...\n");
    
    const results = await Promise.all(ENDPOINTS.map(testEndpoint));
    
    // 找出有效的端点
    const working = results.filter(r => r.status === 200);
    
    if (working.length > 0) {
        console.log("\n✅ Working endpoint(s) found:");
        working.forEach(r => console.log("  -", r.endpoint));
    } else {
        console.log("\n❌ No working endpoints found");
        console.log("\n需要用户提供正确的API文档或端点信息");
    }
    
    return results;
}

// 生成图片函数（需要正确的端点）
async function generateImage(promptKey, outputPath) {
    console.log(`Generating image: ${promptKey}`);
    // TODO: 实现图片生成逻辑
    console.log("需要正确的API端点才能生成图片");
}

// 测试所有端点
testAllEndpoints();

module.exports = { testAllEndpoints, generateImage, PROMPTS };
