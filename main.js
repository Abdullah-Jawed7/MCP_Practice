import { Agent, MCPServerStdio, withTrace  } from '@openai/agents';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import { runner } from './setupConfig.js';

// __dirname workaround for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const samplesDir = path.join(__dirname, 'sample_files');
  const mcpServer = new MCPServerStdio({
    name: 'Filesystem Server, via npx',
    fullCommand: `npx -y @modelcontextprotocol/server-filesystem ${samplesDir}`,
  });

  
  try {
    
      await mcpServer.connect();
    // await withTrace('MCP Filesystem Example', async () => {
    
    // });
      const agent = new Agent({
        name: 'MCP Assistant',
        instructions:
          'Use the tools to read the filesystem and answer questions based on those files. If you are unable to find any files, you can say so instead of assuming they exist.',
        mcpServers: [mcpServer],
        modelSettings:{maxTurns:20}
      });

      // let message = 'Read the files and list them.';
      // console.log(`Running: ${message}`);
      // let result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'What is my #1 favorite book?';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'Look at my favorite songs. Suggest one new song that I might like.';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'Find out the job from jobs.json file that related to software development and provide me Id of that job.';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'Analyze the  Abdullah_MERN_CV.txt file and take out the skills from it then find job that fit on provided skills from jobs.json file and also provide id of that job';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'empty the file of favorite_songs.txt .';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);
   
        // ***Failed***
      // message = 'delete the file of favorite_songs.txt .';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);  // I am sorry, I cannot delete files. My capabilities are limited to reading, writing, and editing files, as well as listing and creating directories.

      // message = 'create the file named "movies.txt" where you can and add top 5 2024 movies details.';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'create the file named "projects.json" where you can be ,then create json data of projects from Abdullah_MERN_CV.txt file and add them in "projects.json" file';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);

      // message = 'create the file named "todo.html" where you can be ,then create simple todo application in "todo.html" file ';
      // console.log(`\nRunning: ${message}\n`);
      // result = await runner.run(agent, message);
      // console.log(result.finalOutput);
          
      // let message = 'update todo application UI ,add dual theme mode , change color palette in to professional colors , modify alignment of elements like professional in "todo.html" file in your accessible directory ';
      // console.log(`\nRunning: ${message}\n`);
      // let result = await runner.run(agent, message);
      // console.log(result.finalOutput);


  } finally {
    await mcpServer.close();
  }
}

main().catch((err) => {
  console.error("error:" , err);
  process.exit(1);
});
