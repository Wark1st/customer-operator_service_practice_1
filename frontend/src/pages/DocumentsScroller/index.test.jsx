import {render, screen, waitFor, fireEvent} from '@testing-library/react';
import {DocumentsScroller} from './DocumentsScroller';
import {trpc} from '../../lib/trpc';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {MemoryRouter} from 'react-router-dom';
import {TDocument} from '../../lib/types';
import {DOCUMENT_STATUSES} from '../../lib/enums';

// Mock dependencies
jest.mock('../../lib/trpc', () => ({
    trpc: {
        getDocs: {
            useQuery: jest.fn()
        }
    }
}));

jest.mock('notyf', () => {
    return class {
        error = jest.fn();
    };
});

const mockDocuments = [
    {
        id: 1,
        title: 'Document 1',
        documentDate: new Date('2024-01-01'),
        customer: 'Customer A',
        organization: 'Org X',
        status: DOCUMENT_STATUSES.AWAITING_SIGNING,
        createdDocument: 'sfdsdfsdf',
        comment: 'sdfsdfsdf'
    }
    // ...add more mock documents
];

const Wrapper = ({children}) => (
    <MemoryRouter>
        <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
    </MemoryRouter>
);

describe('DocumentsScroller', () => {
    beforeEach(() => {
        (trpc.getDocs.useQuery as jest.Mock).mockImplementation(() => ({
            data: mockDocuments,
            error: null,
            isLoading: false,
            isError: false
        }));
    });

    test('1. Renders loading state initially', () => {
        (trpc.getDocs.useQuery as jest.Mock).mockImplementation(() => ({
            isLoading: true
        }));

        render(<DocumentsScroller />, {wrapper: Wrapper});
        expect(screen.getByTestId('loader')).toBeInTheDocument();
    });

    test('2. Displays documents after loading', async () => {
        render(<DocumentsScroller />, {wrapper: Wrapper});

        await waitFor(() => {
            expect(screen.getByText('Document 1')).toBeInTheDocument();
            expect(screen.getByText('Customer A')).toBeInTheDocument();
            expect(screen.getByText('Org X')).toBeInTheDocument();
        });
    });

    test('3. Handles search functionality', async () => {
        render(<DocumentsScroller />, {wrapper: Wrapper});

        const searchInput = screen.getByPlaceholderText('Search...');
        fireEvent.change(searchInput, {target: {value: 'test'}});

        await waitFor(() => {
            expect(trpc.getDocs.useQuery).toHaveBeenCalledWith({
                ...expect.any(Object),
                search: 'test'
            });
        });
    });

    test('4. Applies filters correctly', async () => {
        render(<DocumentsScroller />, {wrapper: Wrapper});

        // Simulate filter application
        const filterButton = screen.getByText('Apply Filters');
        fireEvent.click(filterButton);

        await waitFor(() => {
            expect(trpc.getDocs.useQuery).toHaveBeenCalledWith(
                expect.objectContaining({
                    status: 'approved',
                    organization: 'Org Y'
                })
            );
        });
    });

    test('5. Handles API errors', async () => {
        const errorMessage = 'Failed to load';
        (trpc.getDocs.useQuery as jest.Mock).mockImplementation(() => ({
            error: new Error(errorMessage),
            isError: true
        }));

        render(<DocumentsScroller />, {wrapper: Wrapper});

        await waitFor(() => {
            expect(Notyf.prototype.error).toHaveBeenCalledWith(`Ошибка загрузки: ${errorMessage}`);
        });
    });

    test('6. Navigates to document details', async () => {
        render(<DocumentsScroller />, {wrapper: Wrapper});

        const firstDocumentLink = screen.getAllByRole('link')[0];
        expect(firstDocumentLink).toHaveAttribute('href', '/document/1');
    });
});
