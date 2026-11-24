import { expect, jest, test } from "@jest/globals";

const termekModelMock = {
    getAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
};
jest.unstable_mockModule("../models/termekModel.js", () => ({
    default: termekModelMock,
}));

const { default: TermekController } =
    await import("../controllers/termekController.js");

const createResponse = () => {
    const res = { status: jest.fn(), json: jest.fn() };
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

test("dummy test", async () => {
    const products = [{ id: 1, name: "Laptop" }];
    termekModelMock.getAll.mockResolvedValue(products);
    const req = createResponse();
    const result = await TermekController.getAll({ params: {} }, req);
    expect(result).toBeUndefined();
});
