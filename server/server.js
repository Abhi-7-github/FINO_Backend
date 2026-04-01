const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.mongodb_uri;

const startServer = async () => {
	try {
		if (!MONGODB_URI) {
			throw new Error('Missing mongodb_uri in environment variables');
		}

		await mongoose.connect(MONGODB_URI);

		app.listen(PORT, () => {
			console.log(`FINO backend server running on port ${PORT}`);
		});
	} catch (error) {
		console.error(`Server startup failed: ${error.message}`);
		process.exit(1);
	}
};

startServer();
