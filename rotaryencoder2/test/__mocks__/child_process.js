const child_process = jest.createMockFromModule('child_process');
child_process.exec = jest.fn()

module.exports = child_process;