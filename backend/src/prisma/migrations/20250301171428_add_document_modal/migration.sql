-- CreateTable
CREATE TABLE "document" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "documentDate" TIMESTAMP(3) NOT NULL,
    "customer" TEXT NOT NULL,
    "createdDocument" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "organization" TEXT NOT NULL,

    CONSTRAINT "document_pkey" PRIMARY KEY ("id")
);
